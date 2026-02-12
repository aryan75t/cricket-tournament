# Find Your Computer's IP Address

## 🍎 macOS

Open Terminal and run:
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Output will look like:**
```
inet 192.168.1.100 netmask 0xffffff00 broadcast 192.168.1.255
```

**Use this: `192.168.1.100`** (numbers may be different)

---

## 🪟 Windows

Press `Windows Key + R`, type `cmd`, then:
```bash
ipconfig
```

**Look for:**
```
Ethernet adapter / WiFi:
  ...
  IPv4 Address . . . . . . . . . . : 192.168.1.100
```

**Use this: `192.168.1.100`**

---

## 🐧 Linux

```bash
hostname -I
```

Or:
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Use the number that appears** (typically `192.168.x.x` or `10.0.x.x`)

---

## 📱 Now on Your Mobile Phone

1. Make sure phone is on **SAME WiFi** as your computer
2. Open any browser (Chrome, Safari, Firefox, etc.)
3. In address bar, type:
   ```
   http://192.168.1.100:3000
   ```
   *(Replace 192.168.1.100 with YOUR IP from above)*
4. Press Enter
5. See your cricket tournament app! 🏏

---

## ⚠️ Important Notes

- **IP Address Changes**: Each time you reconnect to WiFi, your IP might change (not always, depends on router)
- **Private Network Only**: This only works if phone and computer are on same WiFi
- **Port 3000**: Must be running `npm start -- --host 0.0.0.0`
- **First Time**: May take 10-30 seconds to load (JavaScript bundling)

---

## ✅ Troubleshooting

**"Cannot reach"?**
- Verify you typed IP correctly
- Make sure `npm start` is running
- Both devices on same WiFi?
- Firewall blocking port 3000?

**"Wrong numbers in address bar"?**
- Copy IP from terminal exactly
- No extra spaces
- Include the port `:3000`

**Example Correct Address:**
- ✅ `http://192.168.1.100:3000`
- ✅ `http://10.0.0.50:3000`
- ❌ `http://192.168.1.100` (missing port)
- ❌ `192.168.1.100:3000` (missing http://)

---

## 🎯 Summary

1. **Terminal**: `ifconfig | grep "inet " | grep -v 127.0.0.1`
2. **Copy IP**: `192.168.x.x`
3. **Terminal**: `npm start -- --host 0.0.0.0`
4. **Phone**: `http://192.168.x.x:3000`
5. **Enjoy!** 🏏

Your app is now mobile responsive and accessible from any device on your WiFi network!
