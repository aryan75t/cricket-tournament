#!/bin/bash

# 🏏 Cricket Tournament App - Mobile Testing Script
# Run this to start your app and access it from mobile

echo "🏏 Cricket Tournament - Mobile Test Setup"
echo "=========================================="
echo ""

# Get IP address
echo "Finding your computer's IP address..."
IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1)

if [ -z "$IP" ]; then
    echo "⚠️  Could not find IP address automatically"
    echo "Run this manually: ifconfig | grep 'inet ' | grep -v 127.0.0.1"
else
    echo "✓ Your IP Address: $IP"
    echo ""
    echo "📱 On your mobile phone, visit:"
    echo "   http://$IP:3000"
    echo ""
fi

echo "Starting development server..."
echo "Server will be accessible on:"
echo "  • Local: http://localhost:3000"
echo "  • Network: http://$IP:3000 (if found)"
echo ""
echo "Make sure your phone is on the SAME WiFi network!"
echo "Press Ctrl+C to stop the server"
echo ""

# Start the server with host binding
npm start -- --host 0.0.0.0
