// Network System - P2P communication using PeerJS
const Network = {
    peer: null,
    connections: new Map(), // For host: map of peerId -> connection
    hostConnection: null,   // For guest: connection to host
    isHost: false,
    roomCode: null,
    myPeerId: null,
    myPlayerData: null,
    reconnectAttempts: 0,
    maxReconnectAttempts: 5,

    // Event callbacks
    callbacks: {
        onPlayerJoin: null,
        onPlayerLeave: null,
        onGameStateUpdate: null,
        onMessage: null,
        onConnectionLost: null,
        onReconnected: null,
        onError: null
    },

    // Initialize PeerJS
    async init(customPeerId = null) {
        return new Promise((resolve, reject) => {
            // Use custom peer ID if provided (for host), otherwise generate random one
            const peerId = customPeerId || ('mds_' + this.generateId(12));

            this.peer = new Peer(peerId, {
                debug: 0, // Set to 2 for debugging
                config: {
                    iceServers: [
                        { urls: 'stun:stun.l.google.com:19302' },
                        { urls: 'stun:stun1.l.google.com:19302' },
                        { urls: 'stun:stun2.l.google.com:19302' }
                    ]
                }
            });

            this.peer.on('open', (id) => {
                console.log('Peer connected with ID:', id);
                this.myPeerId = id;
                resolve(id);
            });

            this.peer.on('error', (err) => {
                console.error('Peer error:', err);
                if (err.type === 'unavailable-id') {
                    // Try again with a new ID (only for non-custom IDs)
                    this.peer.destroy();
                    if (customPeerId) {
                        // For custom peer ID (host), reject - room code already in use
                        reject(new Error('Room code already in use'));
                    } else {
                        this.init().then(resolve).catch(reject);
                    }
                } else if (err.type === 'peer-unavailable') {
                    if (this.callbacks.onError) {
                        this.callbacks.onError('roomNotFound');
                    }
                } else {
                    reject(err);
                }
            });

            this.peer.on('disconnected', () => {
                console.log('Peer disconnected, attempting reconnect...');
                this.attemptReconnect();
            });

            // Host: handle incoming connections
            this.peer.on('connection', (conn) => {
                this.handleIncomingConnection(conn);
            });

            // Timeout after 15 seconds
            setTimeout(() => {
                if (!this.myPeerId) {
                    reject(new Error('Connection timeout'));
                }
            }, 15000);
        });
    },

    // Generate a random ID
    generateId(length = 6) {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    },

    // Create a room (become host)
    async createRoom(playerData, retryCount = 0) {
        const maxRetries = 3;
        this.isHost = true;
        this.roomCode = this.generateId(6);

        // Destroy current peer and reinitialize with room code as peer ID
        // This ensures guests can find us using the room code
        if (this.peer) {
            this.peer.destroy();
        }

        const hostPeerId = 'mds_' + this.roomCode;

        try {
            await this.init(hostPeerId);
        } catch (error) {
            // If room code is already in use, try again with a new code
            if (error.message === 'Room code already in use' && retryCount < maxRetries) {
                console.log('Room code collision, generating new code...');
                return this.createRoom(playerData, retryCount + 1);
            }
            throw error;
        }

        this.myPlayerData = {
            ...playerData,
            id: this.myPeerId,
            isHost: true,
            joinedAt: Date.now()
        };

        // Save session for reconnection
        Storage.session.save({
            roomCode: this.roomCode,
            peerId: this.myPeerId,
            isHost: true,
            playerData: this.myPlayerData
        });

        return this.roomCode;
    },

    // Join a room (become guest)
    async joinRoom(roomCode, playerData) {
        return new Promise((resolve, reject) => {
            const hostPeerId = 'mds_' + roomCode;

            // Check if we have the full host peer ID stored
            const conn = this.peer.connect(hostPeerId, {
                reliable: true,
                metadata: { type: 'join' }
            });

            const timeout = setTimeout(() => {
                conn.close();
                reject(new Error('Connection timeout'));
            }, 10000);

            conn.on('open', () => {
                clearTimeout(timeout);
                this.hostConnection = conn;
                this.roomCode = roomCode;
                this.isHost = false;
                this.myPlayerData = {
                    ...playerData,
                    id: this.myPeerId,
                    isHost: false,
                    joinedAt: Date.now()
                };

                // Send join request
                this.sendToHost({
                    type: 'JOIN_REQUEST',
                    player: this.myPlayerData
                });

                this.setupGuestConnection(conn);

                // Save session for reconnection
                Storage.session.save({
                    roomCode: this.roomCode,
                    peerId: this.myPeerId,
                    isHost: false,
                    playerData: this.myPlayerData
                });

                resolve(true);
            });

            conn.on('error', (err) => {
                clearTimeout(timeout);
                console.error('Join error:', err);
                reject(err);
            });
        });
    },

    // Handle incoming connection (host only)
    handleIncomingConnection(conn) {
        if (!this.isHost) return;

        console.log('Incoming connection:', conn.peer);

        conn.on('open', () => {
            this.connections.set(conn.peer, conn);
            this.setupHostConnection(conn);
        });

        conn.on('error', (err) => {
            console.error('Connection error:', err);
            this.connections.delete(conn.peer);
        });
    },

    // Setup connection handlers for host
    setupHostConnection(conn) {
        conn.on('data', (data) => {
            this.handleHostMessage(conn.peer, data);
        });

        conn.on('close', () => {
            console.log('Connection closed:', conn.peer);
            const playerData = this.getPlayerByPeerId(conn.peer);
            this.connections.delete(conn.peer);

            if (playerData && this.callbacks.onPlayerLeave) {
                this.callbacks.onPlayerLeave(playerData);
            }
        });
    },

    // Setup connection handlers for guest
    setupGuestConnection(conn) {
        conn.on('data', (data) => {
            this.handleGuestMessage(data);
        });

        conn.on('close', () => {
            console.log('Connection to host closed');
            if (this.callbacks.onConnectionLost) {
                this.callbacks.onConnectionLost();
            }
            this.attemptReconnect();
        });
    },

    // Handle messages received by host
    handleHostMessage(peerId, data) {
        console.log('Host received:', data.type, 'from', peerId);

        switch (data.type) {
            case 'JOIN_REQUEST':
                if (this.callbacks.onPlayerJoin) {
                    const result = this.callbacks.onPlayerJoin(data.player);
                    if (result.accepted) {
                        this.sendToPeer(peerId, {
                            type: 'JOIN_ACCEPTED',
                            playerId: data.player.id
                        });
                    } else {
                        this.sendToPeer(peerId, {
                            type: 'JOIN_REJECTED',
                            reason: result.reason
                        });
                        const conn = this.connections.get(peerId);
                        if (conn) {
                            setTimeout(() => conn.close(), 100);
                        }
                    }
                }
                break;

            case 'GAME_ACTION':
                if (this.callbacks.onMessage) {
                    this.callbacks.onMessage(peerId, data);
                }
                break;

            case 'PING':
                this.sendToPeer(peerId, { type: 'PONG' });
                break;

            default:
                if (this.callbacks.onMessage) {
                    this.callbacks.onMessage(peerId, data);
                }
        }
    },

    // Handle messages received by guest
    handleGuestMessage(data) {
        console.log('Guest received:', data.type);

        switch (data.type) {
            case 'JOIN_ACCEPTED':
                console.log('Join accepted!');
                break;

            case 'JOIN_REJECTED':
                console.log('Join rejected:', data.reason);
                if (this.callbacks.onError) {
                    this.callbacks.onError(data.reason);
                }
                this.disconnect();
                break;

            case 'GAME_STATE':
                if (this.callbacks.onGameStateUpdate) {
                    this.callbacks.onGameStateUpdate(data.state);
                }
                break;

            case 'PONG':
                // Connection is alive
                break;

            default:
                if (this.callbacks.onMessage) {
                    this.callbacks.onMessage(null, data);
                }
        }
    },

    // Send message to a specific peer (host only)
    sendToPeer(peerId, data) {
        const conn = this.connections.get(peerId);
        if (conn && conn.open) {
            conn.send(data);
            return true;
        }
        return false;
    },

    // Send message to host (guest only)
    sendToHost(data) {
        if (this.hostConnection && this.hostConnection.open) {
            this.hostConnection.send(data);
            return true;
        }
        return false;
    },

    // Broadcast message to all connected peers (host only)
    broadcast(data) {
        if (!this.isHost) return;

        this.connections.forEach((conn, peerId) => {
            if (conn.open) {
                conn.send(data);
            }
        });
    },

    // Broadcast game state to all players
    broadcastGameState(state) {
        this.broadcast({
            type: 'GAME_STATE',
            state: state
        });
    },

    // Send game action (guest to host)
    sendGameAction(action, data) {
        if (this.isHost) {
            // Host handles action locally
            if (this.callbacks.onMessage) {
                this.callbacks.onMessage(this.myPeerId, {
                    type: 'GAME_ACTION',
                    action: action,
                    data: data,
                    playerId: this.myPeerId
                });
            }
        } else {
            this.sendToHost({
                type: 'GAME_ACTION',
                action: action,
                data: data,
                playerId: this.myPeerId
            });
        }
    },

    // Get player data by peer ID (used by host)
    getPlayerByPeerId(peerId) {
        // This should be implemented by the game logic
        return null;
    },

    // Attempt to reconnect
    async attemptReconnect() {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            console.log('Max reconnect attempts reached');
            if (this.callbacks.onConnectionLost) {
                this.callbacks.onConnectionLost();
            }
            return;
        }

        this.reconnectAttempts++;
        console.log(`Reconnect attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);

        try {
            if (this.peer.destroyed) {
                await this.init();
            } else {
                this.peer.reconnect();
            }

            // Wait a bit for reconnection
            await new Promise(resolve => setTimeout(resolve, 2000));

            if (this.peer.open) {
                this.reconnectAttempts = 0;
                if (this.callbacks.onReconnected) {
                    this.callbacks.onReconnected();
                }
            } else {
                // Try again
                setTimeout(() => this.attemptReconnect(), 2000 * this.reconnectAttempts);
            }
        } catch (e) {
            console.error('Reconnect failed:', e);
            setTimeout(() => this.attemptReconnect(), 2000 * this.reconnectAttempts);
        }
    },

    // Get connected player count
    getConnectedCount() {
        if (this.isHost) {
            return this.connections.size + 1; // +1 for host
        }
        return this.hostConnection && this.hostConnection.open ? 1 : 0;
    },

    // Check if connected
    isConnected() {
        if (this.isHost) {
            return this.peer && this.peer.open;
        }
        return this.hostConnection && this.hostConnection.open;
    },

    // Disconnect from room
    disconnect() {
        if (this.isHost) {
            // Close all connections
            this.connections.forEach(conn => conn.close());
            this.connections.clear();
        } else if (this.hostConnection) {
            this.hostConnection.close();
            this.hostConnection = null;
        }

        this.roomCode = null;
        this.isHost = false;
        Storage.session.clear();
    },

    // Destroy peer completely
    destroy() {
        this.disconnect();
        if (this.peer) {
            this.peer.destroy();
            this.peer = null;
        }
        this.myPeerId = null;
    },

    // Set event callbacks
    on(event, callback) {
        if (this.callbacks.hasOwnProperty('on' + event.charAt(0).toUpperCase() + event.slice(1))) {
            this.callbacks['on' + event.charAt(0).toUpperCase() + event.slice(1)] = callback;
        }
    }
};
