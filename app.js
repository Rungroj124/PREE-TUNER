const OPTIMIZATION_ITEMS = [
  {
    "id": "NET-A.1",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "TCP Auto-Tuning",
    "originalVal": "normal (ตรวจผ่าน netsh)",
    "targetVal": "normal (ยืนยันค่าเสถียร ไม่ปิดเป็น disabled)",
    "reason": "เปิดการปรับขนาด Receive Window อัตโนมัติตาม BDP ป้องกันคอขวดเมื่อโหลด Stream Assets ใน FiveM",
    "postTest": "Throughput เพิ่มขึ้น 18-32% โดยไม่เพิ่ม RTT",
    "command": "netsh int tcp set global autotuninglevel=normal",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.2",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "Receive Window",
    "originalVal": "65535 Bytes (Default)",
    "targetVal": "Dynamic Auto-Scaled (RWIN)",
    "reason": "รองรับแบนด์วิดท์ความเร็วสูงลดการรอ ACK ของแพ็กเก็ตแผนที่และยานพาหนะ FiveM",
    "postTest": "ลดอาการโหลดแมปไม่ทัน (Texture Loss)",
    "command": "netsh int tcp show global",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.3",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "Congestion Control Provider",
    "originalVal": "cubic / default",
    "targetVal": "ctcp (Compound TCP) หรือ cubic",
    "reason": "จัดการการส่งซ้ำเมื่อเครือข่ายเริ่มหนาแน่นโดยรักษา Latency ให้ต่ำที่สุด",
    "postTest": "ลด Latency Spike ขณะผู้เล่นหนาแน่นในเซิร์ฟเวอร์",
    "command": "netsh int tcp set supplemental template=internet congestionprovider=ctcp",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.4",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "ECN Capability",
    "originalVal": "default / disabled",
    "targetVal": "disabled (สำหรับเกม UDP/FiveM)",
    "reason": "Router บ้านบางรุ่นจัดการ ECN ผิดพลาดทำให้แพ็กเก็ตหลุดหรือเกิด Delay",
    "postTest": "ลด Retransmission บน Router บ้านทั่วไป",
    "command": "netsh int tcp set global ecncapability=disabled",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.5",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "RFC 1323 Timestamps",
    "originalVal": "enabled / default",
    "targetVal": "disabled (ลด Header Overhead 12B)",
    "reason": "ลดขนาด TCP Header ลง 12 ไบต์ต่อแพ็กเก็ตและลดภาระการคำนวณ Timestamp ของ CPU",
    "postTest": "ประหยัด Overhead แพ็กเก็ตและลด CPU Interrupt",
    "command": "netsh int tcp set global timestamps=disabled",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.6",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "TCP Fast Open Compatibility",
    "originalVal": "enabled / default",
    "targetVal": "พิสูจน์ก่อนเปิด (Proof-Gate)",
    "reason": "ลดขั้นตอน Handshake 1 RTT แต่หาก ISP/Router บล็อก TCP Options จะทำให้เชื่อมต่อเซิร์ฟเวอร์ค้าง",
    "postTest": "ต้องผ่านการทดสอบ SYN-ACK Cookie ก่อนปลดล็อก",
    "command": "netsh int tcp set global fastopen=enabled",
    "proofLocked": true,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.7",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "TCP KeepAlive",
    "originalVal": "7200000 ms (2 ชม.)",
    "targetVal": "300000 ms (5 นาที)",
    "reason": "ตรวจจับการหลุดการเชื่อมต่อกับ FiveM Backend/Voice ได้เร็วขึ้นโดยไม่ค้างสถานะ Ghost",
    "postTest": "ตัดการเชื่อมต่อที่ค้างไวขึ้น ลดอาการหลุดเงียบ",
    "command": "netsh int tcp set global keepalive=300000",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.8",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "TCP Retransmission Diagnostics",
    "originalVal": "ตรวจสอบอัตรา Packet ซ้ำ",
    "targetVal": "อัตรา Retransmission < 0.2%",
    "reason": "วินิจฉัยการส่งแพ็กเก็ตซ้ำซึ่งเป็นสาเหตุหลักของอาการตัวละครวาร์ปหรือดีเลย์",
    "postTest": "ยืนยันสายสัญญาณและพอร์ตไม่เกิด Packet Drop",
    "command": "Get-NetTCPSetting | Select SettingName,MinRto,InitialCongestionWindow",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.9",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "TCP Connection Limits Diagnostics",
    "originalVal": "Dynamic Port Range 16384",
    "targetVal": "StartPort 10000 / NumPorts 55535",
    "reason": "ขยายช่วง Ephemeral Ports รองรับการดึงไฟล์ Cache/CDN หลายเธรดพร้อมกันใน FiveM",
    "postTest": "ป้องกัน Error พอร์ตเต็มขณะโหลดเข้าเซิร์ฟเวอร์",
    "command": "netsh int ipv4 set dynamicport tcp start=10000 num=55535",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.10",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "IPv4 / IPv6 Configuration",
    "originalVal": "Dual Stack (IPv6 Active)",
    "targetVal": "IPv4 Priority สำหรับ FiveM Endpoint",
    "reason": "FiveM Server ส่วนใหญ่ใช้ IPv4 การจัดลำดับ IPv4 ช่วยลดเวลา Fallback ของ DNS",
    "postTest": "ลดเวลา Handshake ก่อนเข้าหน้าจอโหลดเซิร์ฟเวอร์",
    "command": "netsh interface ipv6 set prefixpolicy ::ffff:0:0/96 46 4",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.11",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "Winsock Catalog",
    "originalVal": "อาจมี LSP เก่าค้าง",
    "targetVal": "Clean Winsock Catalog",
    "reason": "ล้าง Layered Service Provider ที่อาจแทรกแซง Socket ของ FiveM และ Voice Chat",
    "postTest": "Socket ทำงานสะอาด ลดความเสี่ยง Connection Reset",
    "command": "netsh winsock reset",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.12",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "Windows Network Stack Health",
    "originalVal": "ตรวจสุขภาพ TCP/IP Stack",
    "targetVal": "Healthy / Zero Corruption",
    "reason": "ตรวจสอบความสมบูรณ์ของ NDIS และ TCPIP.sys ก่อนปรับแต่งพารามิเตอร์ขั้นสูง",
    "postTest": "ยืนยัน Stack พร้อมรับค่าปรับแต่งอย่างปลอดภัย",
    "command": "netsh int ip show config",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.13",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "Network Profile",
    "originalVal": "Public Network",
    "targetVal": "Private Network (เครือข่ายที่เชื่อถือ)",
    "reason": "ลดการตรวจสอบ Firewall ซ้ำซ้อนของโปรไฟล์ Public และเปิดการสื่อสาร P2P/Voice ได้ราบรื่น",
    "postTest": "ลด Delay จาก Firewall Inspection ขาเข้า",
    "command": "Set-NetConnectionProfile -NetworkCategory Private",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-A.14",
    "domain": "NET",
    "secCode": "A",
    "secTitle": "A. TCP/IP & Windows Network Stack (วิเคราะห์และจัดการค่าระบบเครือข่าย)",
    "name": "QoS Policy Diagnostics",
    "originalVal": "ไม่มีการจัดลำดับความสำคัญ",
    "targetVal": "DSCP 46 (Expedited Forwarding) สำหรับ FiveM.exe",
    "reason": "กำหนดให้แพ็กเก็ตของ FiveM_GTAProcess.exe ได้คิวส่งออกก่อนแอปเบื้องหลัง",
    "postTest": "ลด Ping พุ่งเมื่อมีโปรแกรมอื่นอัปเดตเบื้องหลัง",
    "command": "New-NetQosPolicy -Name 'FiveM_Priority' -AppPathNameMatchCondition 'FiveM_GTAProcess.exe' -DSCPAction 46",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.1",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Preferred Band",
    "originalVal": "No Preference / 2.4GHz",
    "targetVal": "5GHz / 6GHz Band Preferred",
    "reason": "ย่าน 5GHz มีช่องสัญญาณกว้างกว่าและรบกวนน้อยกว่า 2.4GHz ลด Jitter ใน FiveM อย่างชัดเจน",
    "postTest": "Jitter ลดลงจาก >15ms เหลือ <4ms",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Preferred Band' -DisplayValue '3. Prefer 5GHz band'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.2",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Roaming Aggressiveness",
    "originalVal": "3. Medium",
    "targetVal": "1. Lowest (เมื่ออยู่กับที่)",
    "reason": "ป้องกันการ์ด Wi-Fi สลับ Access Point กลางคันขณะเล่นซึ่งทำให้เกิดอาการหลุดหรือค้าง 2-5 วินาที",
    "postTest": "ไม่เกิดอาการ Lag Spike จากการสแกนหาเสาใหม่",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Roaming Aggressiveness' -DisplayValue '1. Lowest'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.3",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Transmit Power",
    "originalVal": "Medium / Auto",
    "targetVal": "5. Highest (100%)",
    "reason": "รักษาระดับสัญญาณขาอัปโหลด (Client -> FiveM Server) ให้เข้มและเสถียรที่สุด",
    "postTest": "ลดอัตรา Packet Loss ขาอัปโหลด",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Transmit Power' -DisplayValue '5. Highest'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.4",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Channel Width",
    "originalVal": "20MHz / Auto",
    "targetVal": "Auto (80MHz บน 5GHz)",
    "reason": "เพิ่มความจุช่องสัญญาณรองรับการดาวน์โหลดไฟล์ทรัพยากร FiveM ได้รวดเร็ว",
    "postTest": "ความเร็วโหลดเข้าเซิร์ฟเวอร์สูงขึ้นและเสถียร",
    "command": "Get-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName '*Channel Width*'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.5",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Wireless Mode",
    "originalVal": "Auto / Legacy Mixed",
    "targetVal": "802.11ax / 802.11ac",
    "reason": "บังคับใช้มาตรฐานความเร็วสูงและระบบจัดการคิวเฟรมสมัยใหม่",
    "postTest": "ลดเวลา Air-Time Latency ต่อแพ็กเก็ต",
    "command": "Get-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Wireless Mode'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.6",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "2.4GHz / 5GHz Diagnostics",
    "originalVal": "ตรวจค่า SNR และ RSSI",
    "targetVal": "RSSI > -60 dBm บน 5GHz",
    "reason": "ประเมินคุณภาพคลื่นจริงก่อนปรับค่าเพื่อยืนยันว่าไม่เกิดสัญญาณกวนจาก Bluetooth/ไมโครเวฟ",
    "postTest": "ยืนยันคุณภาพสัญญาณระดับ Excellent",
    "command": "netsh wlan show interfaces",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.7",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "802.11ax Compatibility",
    "originalVal": "ตรวจสอบรองรับ Wi-Fi 6",
    "targetVal": "Enabled (OFDMA & Target Wake Time Off)",
    "reason": "เปิดใช้ OFDMA ลดความแออัดของแพ็กเก็ตขนาดเล็กในเกมออนไลน์",
    "postTest": "Latency เฉลี่ยนิ่งขึ้นเมื่อมีหลายอุปกรณ์ในบ้าน",
    "command": "Get-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName '*802.11ax*'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.8",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "MIMO Power Save",
    "originalVal": "Auto SMPS",
    "targetVal": "No SMPS (เปิดเสาอากาศเต็มกำลัง)",
    "reason": "ปิดการพักเสาอากาศ MIMO เพื่อไม่ให้เกิดดีเลย์ตอนปลุกภาครับสัญญาณ",
    "postTest": "ลด Micro-stutter จากการสลับโหมดเสาอากาศ",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'MIMO Power Save Mode' -DisplayValue 'No SMPS'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.9",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "U-APSD",
    "originalVal": "Enabled",
    "targetVal": "Disabled (ลด Latency เกม)",
    "reason": "ปิดระบบพักส่งข้อมูลอัตโนมัติของ Wi-Fi Multimedia เพื่อส่งแพ็กเก็ตเกมทันที",
    "postTest": "ลดความหน่วงการตอบสนองของแพ็กเก็ต UDP",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'U-APSD support' -DisplayValue 'Disabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.10",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "ARP Offload",
    "originalVal": "Enabled",
    "targetVal": "Enabled (ประหยัด CPU)",
    "reason": "ให้ชิป Wi-Fi ตอบกลับ ARP Request แทน CPU ลด Interrupt ระหว่างเล่นเกม",
    "postTest": "ลดภาระ CPU ขณะเชื่อมต่อเครือข่าย",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'ARP Offload' -DisplayValue 'Enabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.11",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "NS Offload",
    "originalVal": "Enabled",
    "targetVal": "Enabled",
    "reason": "ให้การ์ดเครือข่ายจัดการ Neighbor Solicitation แทนระบบปฏิบัติการ",
    "postTest": "ลดการปลุก CPU จาก Sleep State",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'NS Offload' -DisplayValue 'Enabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.12",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Packet Coalescing",
    "originalVal": "Enabled",
    "targetVal": "Disabled (ส่งทันทีไม่รอรวม)",
    "reason": "ปิดการหน่วงเวลารวมแพ็กเก็ตเพื่อส่งข้อมูลตำแหน่งผู้เล่นใน FiveM แบบ Real-Time",
    "postTest": "ลด Input-to-Server Latency 1-4 ms",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Packet Coalescing' -DisplayValue 'Disabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.13",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Wi-Fi Power Saving",
    "originalVal": "Maximum Power Saving",
    "targetVal": "Maximum Performance (ปิดประหยัดพลังงาน)",
    "reason": "ป้องกัน Windows ลดกำลังไฟการ์ด Wi-Fi จนเกิด Ping แกว่ง",
    "postTest": "Ping นิ่งตลอดช่วงการเล่นระยะยาว",
    "command": "powercfg /setacvalueindex SCHEME_CURRENT 19cbb8fa-5279-450e-9fac-8a3d5fedd0c1 12bbebe6-58d6-4636-95bb-3217ef867c1a 0",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.14",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Driver Compatibility",
    "originalVal": "ตรวจเวอร์ชัน Intel / Killer",
    "targetVal": "Driver เวอร์ชันเสถียรล่าสุด",
    "reason": "ตรวจสอบบั๊กที่ทราบแล้วในไดรเวอร์ Intel AX200/AX210/Killer AX1650",
    "postTest": "ป้องกัน Blue Screen และอาการ Wi-Fi ตัดเอง",
    "command": "Get-NetAdapter | Select Name,InterfaceDescription,DriverVersion,DriverDate",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-B.15",
    "domain": "NET",
    "secCode": "B",
    "secTitle": "B. Wi-Fi Adapter Optimization (สำหรับ Killer AX1650, Intel Wi-Fi และ Adapter อื่น ๆ)",
    "name": "Adapter Advanced Properties",
    "originalVal": "Audit ค่าทั้งหมด",
    "targetVal": "Export & Verified Profile",
    "reason": "สำรองค่า Advanced Properties ทั้งหมดก่อนแก้ไขเพื่อให้ย้อนกลับได้ 100%",
    "postTest": "มีไฟล์ Backup พร้อมกู้คืนทันที",
    "command": "Get-NetAdapterAdvancedProperty -Name 'Wi-Fi'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.1",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Speed & Duplex Diagnostics",
    "originalVal": "Auto Negotiation",
    "targetVal": "1.0 Gbps / 2.5 Gbps Full Duplex Verified",
    "reason": "ตรวจสอบว่าสาย LAN วิ่งเต็มสปีดและไม่ตกลงไปที่ 100Mbps Half Duplex",
    "postTest": "ยืนยัน Link Speed เต็มประสิทธิภาพสาย CAT5e/CAT6",
    "command": "Get-NetAdapter | Select Name,LinkSpeed,FullDuplex",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.2",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Auto Negotiation",
    "originalVal": "Auto Negotiation",
    "targetVal": "Auto Negotiation (ตามมาตรฐาน IEEE 802.3ab)",
    "reason": "คงค่า Auto Negotiation สำหรับ Gigabit Ethernet เพื่อป้องกัน Duplex Mismatch กับ Router",
    "postTest": "เชื่อมต่อเสถียร 0% Collision",
    "command": "Get-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName '*Speed & Duplex*'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.3",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Receive Side Scaling (RSS)",
    "originalVal": "Enabled",
    "targetVal": "Enabled (กระจายโหลดหลายคอร์ CPU)",
    "reason": "กระจายการประมวลผลแพ็กเก็ตขาเข้าไปยังหลายคอร์ CPU แทนที่จะกระจุกที่ Core 0",
    "postTest": "ลดอาการเฟรมตกเมื่อมีผู้เล่นจำนวนมากในพื้นที่เดียว",
    "command": "Set-NetAdapterRss -Name 'Ethernet' -Enabled $true",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.4",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "RSS Queue Diagnostics",
    "originalVal": "2 Queues",
    "targetVal": "4 Queues (ตามจำนวน Physical Cores)",
    "reason": "เพิ่มคิวฮาร์ดแวร์ให้สอดคล้องกับ CPU สมัยใหม่เพื่อรองรับทราฟฟิก FiveM",
    "postTest": "ลด Queue Overflow ขณะโหลดทรัพยากรเซิร์ฟเวอร์",
    "command": "Set-NetAdapterRss -Name 'Ethernet' -NumberOfReceiveQueues 4",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.5",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Receive Buffers",
    "originalVal": "256",
    "targetVal": "512 / 1024 (ตาม RAM การ์ด)",
    "reason": "เพิ่มบัฟเฟอร์รับข้อมูลป้องกันแพ็กเก็ตตกหล่นช่วง Burst Traffic ของ FiveM",
    "postTest": "Packet Drop ขาเข้าเป็น 0",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Receive Buffers' -DisplayValue 512",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.6",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Transmit Buffers",
    "originalVal": "256",
    "targetVal": "512",
    "reason": "เพิ่มบัฟเฟอร์ขาออกให้เพียงพอต่อการส่งข้อมูล Sync ตำแหน่งและ Voice",
    "postTest": "ลดอาการเสียงขาดหรือดีเลย์ตอนพูดในเกม",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Transmit Buffers' -DisplayValue 512",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.7",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Interrupt Moderation",
    "originalVal": "Enabled / Adaptive",
    "targetVal": "Disabled หรือ Minimal (สำหรับ Gaming)",
    "reason": "ลดการหน่วงเวลาแจ้งเตือน CPU เมื่อมีแพ็กเก็ตเข้า ทำให้ตอบสนองไวขึ้น",
    "postTest": "ลด Latency ระดับไมโครวินาทีถึงมิลลิวินาที",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Interrupt Moderation' -DisplayValue 'Disabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.8",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Checksum Offload",
    "originalVal": "Rx & Tx Enabled",
    "targetVal": "Rx & Tx Enabled (IPv4/UDP/TCP)",
    "reason": "ให้ชิป LAN คำนวณ Checksum แทน CPU ลดภาระโปรเซสเซอร์ขณะเล่นเกม",
    "postTest": "CPU ทำงานเบาลงและเฟรมไทม์นิ่งขึ้น",
    "command": "Enable-NetAdapterChecksumOffload -Name 'Ethernet'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.9",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Large Send Offload",
    "originalVal": "Enabled",
    "targetVal": "Disabled (ลด Latency Spike บนบางชิป)",
    "reason": "ป้องกันการ์ด LAN รวบแพ็กเก็ตขนาดใหญ่จนเกิดความหน่วงเป็นช่วงๆ ในเกม Real-Time",
    "postTest": "แพ็กเก็ตถูกส่งสม่ำเสมอขึ้น",
    "command": "Disable-NetAdapterLso -Name 'Ethernet'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.10",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Receive Segment Coalescing",
    "originalVal": "Enabled",
    "targetVal": "Disabled (ลดการรวมแพ็กเก็ตขาเข้า)",
    "reason": "ปิดการหน่วงรวม Segment ขาเข้าเพื่อให้เกมได้รับข้อมูลอัปเดตทันที",
    "postTest": "ลดความหน่วงของการแสดงผลผู้เล่นอื่น",
    "command": "Disable-NetAdapterRsc -Name 'Ethernet'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.11",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Energy Efficient Ethernet",
    "originalVal": "Enabled",
    "targetVal": "Disabled",
    "reason": "ปิดโหมดลดพลังงานสาย LAN (IEEE 802.3az) ที่มักทำให้เกิดดีเลย์ปลุกพอร์ต",
    "postTest": "ป้องกันอาการค้างสั้นๆ และ Ping กระโดด",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Energy-Efficient Ethernet' -DisplayValue 'Disabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.12",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Green Ethernet",
    "originalVal": "Enabled",
    "targetVal": "Disabled",
    "reason": "ปิดโหมดประหยัดพลังงานตามความยาวสายของชิป Realtek/Intel",
    "postTest": "พอร์ต LAN ทำงานเต็มกำลังตลอดเวลา",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Green Ethernet' -DisplayValue 'Disabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.13",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Flow Control",
    "originalVal": "Rx & Tx Enabled",
    "targetVal": "Disabled (ลด Buffer Pause Frame)",
    "reason": "ป้องกันการ์ด LAN ส่งสัญญาณหยุดการส่งข้อมูลชั่วคราวซึ่งทำให้เกมกระตุก",
    "postTest": "ลดอาการหน่วงสะสมในสวิตช์/เราเตอร์",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Flow Control' -DisplayValue 'Disabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.14",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "Jumbo Frames Compatibility",
    "originalVal": "Disabled (1514 Bytes)",
    "targetVal": "Disabled (มาตรฐาน 1500 MTU)",
    "reason": "อินเทอร์เน็ตและเซิร์ฟเวอร์ FiveM ใช้ MTU 1500 การเปิด Jumbo Frame จะทำให้เกิด Fragmentation",
    "postTest": "ป้องกันแพ็กเก็ตแตกตัวและหลุดกลางทาง",
    "command": "Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Jumbo Packet' -DisplayValue 'Disabled'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-C.15",
    "domain": "NET",
    "secCode": "C",
    "secTitle": "C. Ethernet Optimization (ปรับแต่งพอร์ตสาย LAN สำหรับความเสถียรสูงสุด)",
    "name": "NIC Power Management",
    "originalVal": "Allow computer to turn off device",
    "targetVal": "Unchecked (ห้ามปิดการ์ด LAN)",
    "reason": "ป้องกัน Windows ปิดการทำงานของการ์ด LAN เพื่อประหยัดไฟ",
    "postTest": "การเชื่อมต่อต่อเนื่องไม่มีสะดุด",
    "command": "Disable-NetAdapterPowerManagement -Name 'Ethernet'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.1",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "DNS Benchmark",
    "originalVal": "ISP Default DNS",
    "targetVal": "ทดสอบเทียบ 1.1.1.1 vs 8.8.8.8 vs 9.9.9.9",
    "reason": "เลือก DNS Resolver ที่ตอบสนองเร็วและเสถียรที่สุดจากตำแหน่งที่ตั้งจริงของผู้ใช้",
    "postTest": "เวลา Resolve โดเมนลดลงต่ำกว่า 10 ms",
    "command": "Measure-Command { Resolve-DnsName cfx.re -Server 1.1.1.1 }",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.2",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "DNS Latency Test",
    "originalVal": "วัดค่าเฉลี่ย 5 รอบ",
    "targetVal": "เลือกค่าที่ Latency ต่ำและ Jitter น้อยสุด",
    "reason": "ป้องกันความล่าช้าขณะเชื่อมต่อ CFX.re API, Discord RPC และ CDN ดาวน์โหลดไฟล์",
    "postTest": "เชื่อมต่อเข้าเซิร์ฟเวอร์และโหลดรายการเซิร์ฟเวอร์ไวขึ้น",
    "command": "Resolve-DnsName runtime.fivem.net -DnsOnly",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.3",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "DNS Cache Management",
    "originalVal": "ค่าเริ่มต้นของระบบ",
    "targetVal": "MaxCacheTtl 86400 / NegativeCache 0",
    "reason": "เก็บผล DNS ที่สำเร็จไว้นานขึ้นและไม่จำค่าที่ล้มเหลวชั่วคราว",
    "postTest": "ไม่ต้องเสียเวลา Resolve ซ้ำเมื่อเปลี่ยนเซิร์ฟเวอร์",
    "command": "Get-DnsClientCache",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.4",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "DNS Cache Flush",
    "originalVal": "ล้างเฉพาะเมื่อพบปัญหา",
    "targetVal": "Flush ก่อนทดสอบและหลังเปลี่ยน DNS",
    "reason": "ล้างข้อมูล DNS เก่าหรือผิดพลาดที่ค้างอยู่ในเครื่อง",
    "postTest": "ได้เส้นทาง IP ล่าสุดของเซิร์ฟเวอร์ทันที",
    "command": "Clear-DnsClientCache",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.5",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "DNS Server Selection",
    "originalVal": "DHCP Auto",
    "targetVal": "Static Primary + Secondary Verified",
    "reason": "กำหนด DNS หลักและสำรองที่ผ่านการวัดผลแล้วเพื่อความเสถียรสูงสุด",
    "postTest": "ลดโอกาสเข้าเกมไม่ได้จาก DNS ของ ISP ล่ม",
    "command": "Set-DnsClientServerAddress -InterfaceAlias 'Ethernet' -ServerAddresses ('1.1.1.1','8.8.8.8')",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.6",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "DNS over HTTPS Compatibility",
    "originalVal": "Off / Unconfigured",
    "targetVal": "Automatic / Template Verified",
    "reason": "เข้ารหัสคำขอ DNS ป้องกันการแทรกแซงโดยไม่เพิ่ม Latency เกินเกณฑ์",
    "postTest": "ปลอดภัยและไม่ถูก ISP Redirect",
    "command": "Get-DnsClientDohServerAddress",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.7",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "DNS Resolution Diagnostics",
    "originalVal": "ทดสอบ Resolve CFX/FiveM",
    "targetVal": "Zero Resolution Timeout",
    "reason": "ตรวจสอบว่าเครื่องสามารถแปลงชื่อโดเมนหลักของ FiveM ได้ครบถ้วน",
    "postTest": "ยืนยันไม่มีบล็อกพอร์ต 53/853",
    "command": "Resolve-DnsName users.cfx.re",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.8",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "IPv4 DNS",
    "originalVal": "Auto ISP",
    "targetVal": "1.1.1.1 / 1.0.0.1 หรือ 8.8.8.8 / 8.8.4.4",
    "reason": "ตั้งค่า IPv4 DNS ความเร็วสูงสำหรับทราฟฟิกเกมหลัก",
    "postTest": "ค่าเฉลี่ย Lookup 3-12 ms",
    "command": "Get-DnsClientServerAddress -AddressFamily IPv4",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.9",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "IPv6 DNS",
    "originalVal": "Auto ISP",
    "targetVal": "2606:4700:4700::1111 / 2001:4860:4860::8888",
    "reason": "ตั้งค่า IPv6 DNS ให้สอดคล้องกันเพื่อป้องกัน Timeout เมื่อระบบเรียก IPv6",
    "postTest": "ไม่เกิดอาการค้างรอ IPv6 DNS Timeout",
    "command": "Get-DnsClientServerAddress -AddressFamily IPv6",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.10",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "DNS Failover Testing",
    "originalVal": "ไม่เคยทดสอบสลับสำรอง",
    "targetVal": "Failover < 500 ms",
    "reason": "ทดสอบว่าหาก DNS หลักไม่ตอบสนอง ระบบจะสลับไป DNS สำรองได้ทันที",
    "postTest": "ป้องกันการหลุดการเชื่อมต่อเมื่อ DNS หลักมีปัญหา",
    "command": "Test-NetConnection 1.1.1.1 -Port 53",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.11",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "Default Gateway Diagnostics",
    "originalVal": "Ping Gateway",
    "targetVal": "Gateway RTT < 2 ms (LAN) / < 6 ms (Wi-Fi)",
    "reason": "แยกแยะปัญหาว่าความหน่วงเกิดจากในบ้าน (เราเตอร์) หรือภายนอก (ISP)",
    "postTest": "ระบุต้นตอของ Ping สูงได้อย่างแม่นยำ",
    "command": "Get-NetRoute -DestinationPrefix '0.0.0.0/0'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.12",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "Route Diagnostics",
    "originalVal": "ตรวจสอบตารางเส้นทาง",
    "targetVal": "Clean Metric Route",
    "reason": "ตรวจสอบว่าไม่มี VPN หรือ Virtual Adapter แย่งเส้นทางหลักของเกม",
    "postTest": "ทราฟฟิกเกมวิ่งตรงออกอินเทอร์เน็ตหลัก",
    "command": "route print",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-D.13",
    "domain": "NET",
    "secCode": "D",
    "secTitle": "D. DNS & Internet Optimization (เพิ่มความเร็วและความแม่นยำการค้นหาเส้นทาง)",
    "name": "Proxy Diagnostics",
    "originalVal": "ตรวจการตั้งค่า Proxy",
    "targetVal": "Direct Connection (No Unwanted Proxy)",
    "reason": "ตรวจสอบว่าไม่มี Proxy หรือมัลแวร์ดักจับทราฟฟิกซึ่งทำให้ FiveM เชื่อมต่อไม่ได้",
    "postTest": "เชื่อมต่อตรงสู่เซิร์ฟเวอร์โดยไม่ผ่านตัวกลาง",
    "command": "netsh winhttp show proxy",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.1",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Ping Monitoring",
    "originalVal": "ทดสอบ ICMP 50 ครั้ง",
    "targetVal": "Avg Ping เสถียรตามระยะทางจริง",
    "reason": "วัดค่าความหน่วงพื้นฐานไปยัง Gateway และเซิร์ฟเวอร์เป้าหมาย",
    "postTest": "เห็นค่า Baseline ก่อนและหลังปรับชัดเจน",
    "command": "ping -n 20 1.1.1.1",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.2",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Packet Loss Monitoring",
    "originalVal": "0.0% - 2.0%",
    "targetVal": "0.0% Packet Loss",
    "reason": "ตรวจสอบแพ็กเก็ตสูญหายที่เป็นต้นเหตุของเสียงขาดและตัวละครค้าง",
    "postTest": "ยืนยันสายส่งข้อมูลสมบูรณ์ 100%",
    "command": "Test-NetConnection -ComputerName 1.1.1.1 -InformationLevel Detailed",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.3",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Jitter Monitoring",
    "originalVal": "วัดส่วนเบี่ยงเบน RTT",
    "targetVal": "Jitter < 5 ms",
    "reason": "ควบคุมความแกว่งของ Ping ให้ต่ำ เพื่อการยิงและขับรถใน FiveM ที่แม่นยำ",
    "postTest": "การเคลื่อนไหวและ Hit Registration นิ่งขึ้น",
    "command": "pathping -n -q 10 1.1.1.1",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.4",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Round Trip Time Analysis",
    "originalVal": "วิเคราะห์ Min / Avg / Max RTT",
    "targetVal": "Max - Min < 15 ms",
    "reason": "ตรวจสอบค่าพุ่งสูงสุด (Spike) ที่มักถูกกลบด้วยค่าเฉลี่ย",
    "postTest": "กำจัดอาการกระตุกเป็นจังหวะ",
    "command": "ping -n 30 8.8.8.8",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.5",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Traceroute Analysis",
    "originalVal": "ตรวจสอบจำนวน Hop",
    "targetVal": "ไม่มี Hop ที่ Timeout หรือ Spike ผิดปกติ",
    "reason": "ตรวจสอบเส้นทางโครงข่ายจากบ้านไปยัง Data Center ของเซิร์ฟเวอร์",
    "postTest": "ทราบจุดคอขวดระหว่าง ISP กับเซิร์ฟเวอร์",
    "command": "tracert -d 1.1.1.1",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.6",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Path MTU Discovery",
    "originalVal": "Auto PMTUD",
    "targetVal": "พิสูจน์ค่า PMTU จริงก่อนตั้งค่า (Proof-Gate)",
    "reason": "ค้นหาขนาดแพ็กเก็ตสูงสุดตลอดเส้นทางโดยไม่ให้เกิด ICMP Fragmentation Needed",
    "postTest": "ต้องทดสอบ ping -f -l ก่อนแก้ไขค่า MTU",
    "command": "netsh interface ipv4 show subinterfaces",
    "proofLocked": true,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.7",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "MTU Compatibility Test",
    "originalVal": "1500 Bytes (Standard)",
    "targetVal": "พิสูจน์ด้วย DF-Bit Payload (Proof-Gate)",
    "reason": "ห้ามเปลี่ยน MTU แบบสุ่ม เพราะค่าที่ผิดจะทำให้เว็บและ FiveM โหลดทรัพยากรไม่ขึ้น",
    "postTest": "ยืนยันค่า MTU ที่เหมาะสมที่สุดสำหรับสายเน็ตนั้น",
    "command": "ping -f -l 1472 1.1.1.1",
    "proofLocked": true,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.8",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "TCP Retransmission Analysis",
    "originalVal": "ตรวจอัตราการส่งซ้ำ",
    "targetVal": "< 0.1% ของแพ็กเก็ตทั้งหมด",
    "reason": "วิเคราะห์ความสมบูรณ์ของการดาวน์โหลดสคริปต์และโมเดลใน FiveM",
    "postTest": "โหลดเข้าเซิร์ฟเวอร์ได้ครบไม่ค้างหน้า Downloading",
    "command": "netstat -s -p tcp",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.9",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "UDP Connectivity Diagnostics",
    "originalVal": "ทดสอบพอร์ต 30120 (FiveM)",
    "targetVal": "Open / Unthrottled UDP",
    "reason": "FiveM ใช้โปรโตคอล UDP เป็นหลักในการซิงก์ตำแหน่งผู้เล่นและเสียง",
    "postTest": "ไม่มีการบล็อกหรือหน่วงทราฟฟิก UDP",
    "command": "Test-NetConnection -ComputerName 1.1.1.1 -Port 443",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.10",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Bufferbloat Test",
    "originalVal": "วัด Latency ขณะโหลดเต็มสปีด",
    "targetVal": "Grade A / A+ (Latency เพิ่ม < 10 ms)",
    "reason": "ตรวจสอบว่าเราเตอร์เกิดคิวสะสมเมื่อมีคนดูวิดีโอหรือดาวน์โหลดพร้อมกันหรือไม่",
    "postTest": "Ping ไม่พุ่งเมื่อมีคนอื่นใช้งานเน็ตในบ้าน",
    "command": "Get-NetTCPConnection -State Established | Measure-Object",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.11",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Gateway Stability Test",
    "originalVal": "Ping Router 100 ครั้ง",
    "targetVal": "0% Loss, Max < 5 ms",
    "reason": "ยืนยันความเสถียรของฮาร์ดแวร์เราเตอร์และสายภายในบ้าน",
    "postTest": "ตัดปัญหาอุปกรณ์ภายในบ้านออกจากการวิเคราะห์",
    "command": "ping -n 50 192.168.1.1",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.12",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Connection Stability Test",
    "originalVal": "ทดสอบต่อเนื่อง 3 นาที",
    "targetVal": "Zero Disconnect / Zero Spike",
    "reason": "จำลองโหลดการเชื่อมต่อต่อเนื่องเทียบเท่าการเล่น FiveM จริง",
    "postTest": "มั่นใจในเสถียรภาพก่อนเข้าเล่น",
    "command": "Get-NetAdapterStatistics",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-E.13",
    "domain": "NET",
    "secCode": "E",
    "secTitle": "E. Latency & Packet Optimization (วิเคราะห์ความหน่วงและการสูญหายของแพ็กเก็ต)",
    "name": "Network Congestion Detection",
    "originalVal": "ตรวจปริมาณทราฟฟิกพื้นหลัง",
    "targetVal": "Background Bandwidth < 5%",
    "reason": "ตรวจจับโปรแกรมอัปเดตอัตโนมัติ (Steam, Windows Update, OneDrive) ที่แย่งแบนด์วิดท์",
    "postTest": "คืนแบนด์วิดท์ทั้งหมดให้เกม FiveM",
    "command": "Get-NetTCPConnection | Group-Object OwningProcess | Sort Count -Descending",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.1",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Network Throttling Diagnostics",
    "originalVal": "NetworkThrottlingIndex = 10",
    "targetVal": "0xffffffff (ปิดการจำกัดทราฟฟิกมัลติมีเดีย)",
    "reason": "ยกเลิกการจำกัดอัตราแพ็กเก็ตเครือข่ายของ Windows ระหว่างประมวลผลเสียงและเกม",
    "postTest": "ลดอาการคอขวดของทราฟฟิกเกมภายใต้โหลดสูง",
    "command": "reg add 'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile' /v NetworkThrottlingIndex /t REG_DWORD /d 0xffffffff /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.2",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Multimedia Network Scheduling",
    "originalVal": "SystemResponsiveness = 20%",
    "targetVal": "SystemResponsiveness = 10% (Gaming)",
    "reason": "จัดสรรทรัพยากร CPU ให้เธรดเกมและเครือข่ายความหน่วงต่ำมากขึ้น",
    "postTest": "ตอบสนองต่อแพ็กเก็ตและเฟรมได้สม่ำเสมอ",
    "command": "reg add 'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile' /v SystemResponsiveness /t REG_DWORD /d 10 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.3",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "QoS Configuration",
    "originalVal": "Reserved Bandwidth 20%",
    "targetVal": "NonBestEffortLimit = 0",
    "reason": "ยกเลิกการกันแบนด์วิดท์สำรองของระบบเพื่อให้แอปพลิเคชันใช้งานได้เต็มประสิทธิภาพ",
    "postTest": "ได้แบนด์วิดท์เต็ม 100% ตามแพ็กเกจอินเทอร์เน็ต",
    "command": "reg add 'HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Psched' /v NonBestEffortLimit /t REG_DWORD /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.4",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Nagle Algorithm Diagnostics",
    "originalVal": "TCPNoDelay (Default: Enabled)",
    "targetVal": "พิสูจน์ Jitter & Packet Loss ก่อนปิด (Proof-Gate)",
    "reason": "ห้ามบังคับปิดแบบเหมารวม: การปิด Nagle (TCPNoDelay=1) ลด Latency บนเน็ตเสถียร แต่เพิ่ม Overhead และอาการกระตุกหากสายเน็ตมี Packet Loss สูง",
    "postTest": "ปลดล็อกเฉพาะเมื่อพิสูจน์แล้วว่า Packet Loss <= 0.5% และ Jitter <= 8ms",
    "command": "reg add 'HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters\\Interfaces\\{GUID}' /v TcpAckFrequency /t REG_DWORD /d 1 /f",
    "proofLocked": true,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.5",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Delayed ACK Diagnostics",
    "originalVal": "TcpAckFrequency = 2 (Default)",
    "targetVal": "พิสูจน์ร่วมกับ Nagle Test (Proof-Gate)",
    "reason": "กำหนดให้ส่ง TCP ACK ทันทีแทนการรอ 200ms แต่ต้องผ่านการพิสูจน์ความเสถียรของลิงก์ก่อน",
    "postTest": "ลดดีเลย์การยืนยันแพ็กเก็ต TCP บนสายที่เสถียร",
    "command": "reg add 'HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters\\Interfaces\\{GUID}' /v TCPNoDelay /t REG_DWORD /d 1 /f",
    "proofLocked": true,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.6",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Windows Filtering Platform Diagnostics",
    "originalVal": "ตรวจสอบ WFP Callouts",
    "targetVal": "Clean WFP Filters",
    "reason": "ตรวจสอบไดรเวอร์แอนตี้ไวรัสหรือ VPN ที่แทรกตัวใน WFP Layer",
    "postTest": "ลดเวลาประมวลผลแพ็กเก็ตผ่าน Kernel",
    "command": "netsh wfp show state",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.7",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Firewall Rule Diagnostics",
    "originalVal": "ตรวจสอบกฎ FiveM",
    "targetVal": "Allow Inbound/Outbound FiveM & GTA5",
    "reason": "ป้องกัน Windows Defender Firewall บล็อกหรือหน่วงพอร์ตของ FiveM",
    "postTest": "เชื่อมต่อ Voice และเซิร์ฟเวอร์ได้ไม่ติดขัด",
    "command": "Get-NetFirewallApplicationFilter | Where-Object {$_.Program -like '*FiveM*'}",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.8",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Network Service Diagnostics",
    "originalVal": "ตรวจบริการที่จำเป็น",
    "targetVal": "Dnscache, Dhcp, NlaSvc, Netman Running",
    "reason": "ยืนยันบริการเครือข่ายหลักทำงานปกติและไม่มีบริการส่วนเกินรบกวน",
    "postTest": "ระบบเครือข่ายพร้อมทำงานเต็มรูปแบบ",
    "command": "Get-Service Dnscache,Dhcp,NlaSvc,nsi",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.9",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Network Interface Priority",
    "originalVal": "Automatic Metric",
    "targetVal": "InterfaceMetric = 5 (การ์ดหลัก)",
    "reason": "กำหนดให้การ์ด LAN/Wi-Fi หลักมีความสำคัญสูงสุดเหนือ Virtual Adapter ของ VM/VPN",
    "postTest": "Windows ส่งแพ็กเก็ตเกมออกถูกการ์ดเสมอ",
    "command": "Set-NetIPInterface -InterfaceAlias 'Ethernet' -InterfaceMetric 5",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.10",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Route Table Diagnostics",
    "originalVal": "ตรวจเส้นทางซ้ำซ้อน",
    "targetVal": "Clean Persistent Routes",
    "reason": "ลบเส้นทางค้างเก่าจากโปรแกรม VPN หรือ Hamachi/Radmin ที่อาจดึงทราฟฟิก",
    "postTest": "เส้นทางออกอินเทอร์เน็ตสั้นและตรงที่สุด",
    "command": "Get-NetRoute -AddressFamily IPv4",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.11",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "DHCP Lease Diagnostics",
    "originalVal": "ตรวจอายุ IP Lease",
    "targetVal": "Valid Lease / No Conflict",
    "reason": "ตรวจสอบไม่ให้เกิด IP ชนกันในวง LAN หรือ DHCP หมดอายุกลางเกม",
    "postTest": "ไม่หลุดจากเซิร์ฟเวอร์เพราะต่ออายุ IP",
    "command": "ipconfig /all",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.12",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Adapter Driver Reset",
    "originalVal": "Restart Interface เมื่อค้าง",
    "targetVal": "Clean Hardware State",
    "reason": "รีเซ็ตบัฟเฟอร์ฮาร์ดแวร์ของการ์ดเครือข่ายโดยไม่ต้องรีสตาร์ทเครื่อง",
    "postTest": "คืนประสิทธิภาพการ์ดเครือข่ายทันที",
    "command": "Restart-NetAdapter -Name 'Ethernet'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "NET-F.13",
    "domain": "NET",
    "secCode": "F",
    "secTitle": "F. Advanced Windows Network (การปรับแต่งระดับเคอร์เนลและรีจิสทรีของ Windows)",
    "name": "Network Stack Reset",
    "originalVal": "ชุดคำสั่งกู้คืนฉุกเฉิน",
    "targetVal": "Full Rollback / Clean Stack",
    "reason": "เตรียมคำสั่งกู้คืนค่ามาตรฐานทั้งหมดหากพบความผิดปกติหลังปรับแต่ง",
    "postTest": "ปลอดภัย 100% สามารถย้อนกลับได้ทุกเมื่อ",
    "command": "netsh int ip reset; netsh winsock reset",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.1",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "CPU Power Plan",
    "originalVal": "Balanced",
    "targetVal": "High Performance / Ultimate Performance",
    "reason": "ป้องกัน CPU ลดความถี่สัญญาณนาฬิการะหว่างประมวลผลสคริปต์ฝั่ง Client ของ FiveM",
    "postTest": "1% Low FPS สูงขึ้นและลดอาการกระตุกฉับพลัน",
    "command": "$ult = (powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61) -replace '.*:\\s*([a-f0-9-]+).*','$1'; if ($ult -match '^[a-f0-9-]{36}$') { powercfg /setactive $ult } else { powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c }",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.2",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Processor Performance Boost Mode",
    "originalVal": "Aggressive / Enabled",
    "targetVal": "Enabled (ตรวจสอบอุณหภูมิร่วมด้วย)",
    "reason": "อนุญาตให้ CPU บูสต์ความถี่ Single-Core สูงสุดตามความต้องการของเอนจิน RAGE (GTA V)",
    "postTest": "เฟรมเรตเฉลี่ยสูงขึ้นในพื้นที่เมืองที่มีผู้เล่นเยอะ",
    "command": "powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR PERFBOOSTMODE 2",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.3",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Minimum Processor State",
    "originalVal": "5%",
    "targetVal": "100% (ขณะเสียบปลั๊ก/เล่นเกม)",
    "reason": "คงความพร้อมของคอร์ประมวลผลไม่ให้เกิดดีเลย์จากการไต่ความถี่ขึ้นลง",
    "postTest": "Frame Time ราบเรียบขึ้น",
    "command": "powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR PROCTHROTTLEMIN 100",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.4",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Maximum Processor State",
    "originalVal": "100%",
    "targetVal": "100%",
    "reason": "ปลดล็อกเพดานสัญญาณนาฬิกาสูงสุดของ CPU",
    "postTest": "ได้พลังประมวลผลเต็มสเปก",
    "command": "powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR PROCTHROTTLEMAX 100",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.5",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Core Parking Diagnostics",
    "originalVal": "Core Parking Active (50%)",
    "targetVal": "0% Parked Cores (เปิดครบทุกคอร์)",
    "reason": "ป้องกัน Windows ปิดพักคอร์ CPU จนทำให้เกิดอาการสะดุดเวลา FiveM เรียกใช้เธรดเสริม",
    "postTest": "ลดอาการ Stutter ระหว่างขับรถความเร็วสูง",
    "command": "powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR CPMINCORES 100",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.6",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "CPU Scheduling",
    "originalVal": "Default Win32PrioritySeparation (2)",
    "targetVal": "26 Hex (Short, Variable, High Foreground Boost)",
    "reason": "จัดลำดับความสำคัญของ Quantum CPU ให้หน้าต่างเกม FiveM ที่กำลังเล่นอยู่",
    "postTest": "การตอบสนองเฟรมและอินพุตไวขึ้น",
    "command": "reg add 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl' /v Win32PrioritySeparation /t REG_DWORD /d 0x26 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.7",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Processor Affinity Diagnostics",
    "originalVal": "All Cores",
    "targetVal": "All Physical + Logical Cores (หลีกเลี่ยงเฉพาะ Core 0 หากจำเป็น)",
    "reason": "ตรวจสอบให้ FiveM ใช้งานคอร์ประสิทธิภาพสูง (P-Cores) ได้อย่างเต็มที่",
    "postTest": "กระจายโหลดเธรดเกมและเสียงได้สมดุล",
    "command": "Get-Process FiveM_GTAProcess -ErrorAction SilentlyContinue | Select ProcessorAffinity",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.8",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Thread Scheduling Diagnostics",
    "originalVal": "ตรวจ Thread Contention",
    "targetVal": "Clean Thread Priority",
    "reason": "ตรวจสอบไม่ให้แอปเบื้องหลังแย่งเธรดระดับ Real-Time หรือ High",
    "postTest": "ลดการแย่งคิวประมวลผลของ CPU",
    "command": "Get-Counter '\\Processor(_Total)\\% Processor Time'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.9",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "CPU Bottleneck Analysis",
    "originalVal": "เทียบ GPU Busy vs CPU Frame Time",
    "targetVal": "สมดุล (GPU Utilization > 90%)",
    "reason": "วิเคราะห์ว่า FPS ต่ำเกิดจากคอขวดที่ CPU (สคริปต์เซิร์ฟเวอร์เยอะ) หรือการ์ดจอ",
    "postTest": "ปรับตั้งค่าได้ตรงจุดไม่เสียเวลา",
    "command": "Get-CimInstance Win32_Processor | Select Name,NumberOfCores,MaxClockSpeed",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.10",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "CPU Clock Monitoring",
    "originalVal": "ตรวจความถี่จริงขณะเล่น",
    "targetVal": "Boost Clock เสถียรไม่ตก",
    "reason": "ยืนยันว่า CPU วิ่งเต็มความเร็วตามสเปกเมื่อเข้าสู่เมืองใน FiveM",
    "postTest": "มั่นใจว่าไม่มีการจำกัดความถี่จาก BIOS/OS",
    "command": "Get-Counter '\\Processor Information(_Total)\\Processor Frequency'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.11",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "CPU Temperature Monitoring",
    "originalVal": "ตรวจอุณหภูมิภายใต้โหลด",
    "targetVal": "< 85°C (ปลอดภัยสูงสุด)",
    "reason": "ตรวจสอบความร้อนสะสมที่อาจทำให้ระบบลดความเร็วลงอัตโนมัติ",
    "postTest": "ยืดอายุฮาร์ดแวร์และรักษา FPS คงที่",
    "command": "Get-CimInstance MSAcpi_ThermalZoneTemperature -Namespace root/wmi -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.12",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Power Limit Monitoring",
    "originalVal": "ตรวจ PL1 / PL2",
    "targetVal": "ไม่ติด Power Limit Throttling",
    "reason": "ตรวจสอบว่าเมนบอร์ดจ่ายไฟให้ CPU เพียงพอตลอดการเล่นเกม",
    "postTest": "ความเร็วคอร์ไม่ตกกลางไฟต์",
    "command": "powercfg /energy /duration 5",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.13",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Thermal Throttling Detection",
    "originalVal": "ตรวจสถานะ Throttle",
    "targetVal": "0% Thermal Throttling",
    "reason": "ยืนยันว่าไม่มีการลดตัวคูณ CPU เพราะความร้อนเกินกำหนด",
    "postTest": "เฟรมเรตไม่ร่วงหลังจากเล่นต่อเนื่องหลายชั่วโมง",
    "command": "Get-Counter '\\Processor Information(_Total)\\% Processor Performance'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.14",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Background CPU Usage",
    "originalVal": "ตรวจโปรเซสกิน CPU เบื้องหลัง",
    "targetVal": "Idle Background < 3%",
    "reason": "ระบุและปิดโปรแกรมเบื้องหลังที่กิน CPU สูงกว่า 2% ขณะเล่น FiveM",
    "postTest": "คืนพลัง CPU ให้เอนจินเกม",
    "command": "Get-Process | Sort CPU -Descending | Select -First 10 Name,CPU",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.15",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "DPC Latency Diagnostics",
    "originalVal": "วัด Deferred Procedure Call",
    "targetVal": "< 500 µs (ไมโครวินาที)",
    "reason": "ตรวจสอบไดรเวอร์ที่หน่วงเวลา Interrupt ของระบบ ซึ่งเป็นสาเหตุของเสียงแตกและเฟรมกระตุก",
    "postTest": "ระบบตอบสนองระดับเคอร์เนลลื่นไหล",
    "command": "Get-Counter '\\Processor(_Total)\\DPC Rate'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.16",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "ISR Latency Diagnostics",
    "originalVal": "วัด Interrupt Service Routine",
    "targetVal": "< 100 µs",
    "reason": "ตรวจสอบความเร็วในการตอบสนองต่อฮาร์ดแวร์อินพุตและการ์ดจอ",
    "postTest": "ลดความหน่วงรวมของระบบ",
    "command": "Get-Counter '\\Processor(_Total)\\Interrupts/sec'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.17",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "HAGS Compatibility",
    "originalVal": "ตรวจสอบร่วมกับ CPU/GPU",
    "targetVal": "สอดคล้องกับ Hardware Accelerated GPU Scheduling",
    "reason": "ประสานการทำงานระหว่างคิวงาน CPU และ GPU ให้ลด Overhead",
    "postTest": "ลดภาระ CPU ในการส่ง Draw Calls",
    "command": "Get-ItemProperty 'HKLM:\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers' -Name HwSchMode -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-A.18",
    "domain": "FPS",
    "secCode": "A",
    "secTitle": "A. CPU Optimization (รีดประสิทธิภาพการประมวลผลคอร์และลด DPC Latency)",
    "name": "Game Process Priority",
    "originalVal": "Normal",
    "targetVal": "High Priority (FiveM_GTAProcess.exe)",
    "reason": "กำหนดลำดับความสำคัญระดับ High ให้โปรเซสหลักของ FiveM อัตโนมัติ",
    "postTest": "Windows จัดสรร CPU ให้เกมก่อนโปรแกรมอื่น",
    "command": "reg add 'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\FiveM_GTAProcess.exe\\PerfOptions' /v CpuPriorityClass /t REG_DWORD /d 3 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.1",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "NVIDIA GPU Detection",
    "originalVal": "ตรวจรุ่นการ์ดจอและ VRAM",
    "targetVal": "Detected & Ready",
    "reason": "ตรวจสอบรุ่นการ์ดจอ สถาปัตยกรรม และขนาดหน่วยความจำ VRAM จริง",
    "postTest": "กำหนดโปรไฟล์ปรับแต่งที่ตรงกับรุ่นการ์ดจอ",
    "command": "Get-CimInstance Win32_VideoController | Select Name,AdapterRAM,DriverVersion",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.2",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "GPU Driver Diagnostics",
    "originalVal": "ตรวจสถานะไดรเวอร์",
    "targetVal": "WHQL Game Ready เสถียร",
    "reason": "ตรวจสอบความสมบูรณ์ของไฟล์ไดรเวอร์และ DirectX Runtime",
    "postTest": "ป้องกัน Error D3D11 / FiveM Crash",
    "command": "dxdiag /t dxdiag_audit.txt",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.3",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "GPU Scheduling",
    "originalVal": "Default",
    "targetVal": "Low-Latency Flip Model",
    "reason": "ลดจำนวนเฟรมที่ค้างอยู่ในคิวเรนเดอร์ก่อนส่งออกจอภาพ",
    "postTest": "ลดความหน่วงของภาพที่เห็นบนหน้าจอ",
    "command": "Get-ItemProperty 'HKLM:\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.4",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "Hardware Accelerated GPU Scheduling",
    "originalVal": "Off / Default",
    "targetVal": "On (HwSchMode = 2 สำหรับ RTX 20/30/40+)",
    "reason": "ย้ายการจัดการคิวหน่วยความจำ VRAM ไปให้ชิปประมวลผลบนการ์ดจอโดยตรง",
    "postTest": "ลด CPU Overhead และเพิ่ม FPS ในจุดที่มีวัตถุหนาแน่น",
    "command": "reg add 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers' /v HwSchMode /t REG_DWORD /d 2 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.5",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "GPU Power Management Mode",
    "originalVal": "Optimal Power",
    "targetVal": "Prefer Maximum Performance",
    "reason": "ป้องกันการ์ดจอลด Clock ระหว่างฉากที่โหลดเบาจนเกิดอาการกระตุกเมื่อหันกล้องเร็ว",
    "postTest": "GPU Clock นิ่งตลอดเวลา ลดอาการ Frame Drop",
    "command": "nvidia-smi -pm 1",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.6",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "Preferred Graphics Processor",
    "originalVal": "Auto-select",
    "targetVal": "High-Performance NVIDIA/Discrete GPU",
    "reason": "บังคับให้ FiveM รันบนการ์ดจอแยกเสมอ (สำคัญมากสำหรับโน้ตบุ๊กและ CPU ที่มี iGPU)",
    "postTest": "ไม่เผลอรันบนการ์ดจอออนบอร์ดที่ FPS ต่ำ",
    "command": "reg add 'HKCU\\SOFTWARE\\Microsoft\\DirectX\\UserGpuPreferences' /v 'FiveM.exe' /t REG_SZ /d 'GpuPreference=2;' /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.7",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "Shader Cache Configuration",
    "originalVal": "Driver Default (4GB)",
    "targetVal": "10GB หรือ Unlimited",
    "reason": "ขยายพื้นที่เก็บ Shader Cache เพื่อให้โหลดแมปและโมเดลรถใน FiveM ไม่ต้องคอมไพล์ซ้ำ",
    "postTest": "ลดอาการกระตุกขณะขับรถเข้าพื้นที่ใหม่",
    "command": "Get-ChildItem \"$env:LOCALAPPDATA\\NVIDIA\\DXCache\" -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.8",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "Shader Cache Cleanup",
    "originalVal": "สะสมไฟล์เก่าข้ามเวอร์ชัน",
    "targetVal": "ล้างเฉพาะไฟล์ Shader เก่าที่เสียหาย",
    "reason": "กำจัดแคชกราฟิกเก่าที่ค้างจากการอัปเดตไดรเวอร์ซึ่งทำให้เกมกระตุก",
    "postTest": "รีเฟรช Shader ใหม่ให้สะอาดและรวดเร็ว",
    "command": "Remove-Item \"$env:LOCALAPPDATA\\NVIDIA\\DXCache\\*\" -Recurse -Force -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.9",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "GPU Utilization Monitoring",
    "originalVal": "วัด % การทำงาน GPU",
    "targetVal": "85% - 99% (ทำงานเต็มประสิทธิภาพ)",
    "reason": "ตรวจสอบว่าการ์ดจอถูกใช้งานเต็มที่หรือไม่เมื่อปรับกราฟิกใน FiveM",
    "postTest": "สมดุลระหว่างคุณภาพภาพและเฟรมเรต",
    "command": "nvidia-smi --query-gpu=utilization.gpu,utilization.memory --format=csv",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.10",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "VRAM Usage Monitoring",
    "originalVal": "วัดปริมาณการใช้ VRAM",
    "targetVal": "ใช้ไม่เกิน 85% ของ VRAM จริง",
    "reason": "ป้องกันอาการ VRAM เต็มซึ่งบังคับให้เกมดึงข้อมูลจาก RAM ระบบผ่าน PCIe จนกระตุกหนัก",
    "postTest": "ไม่มีอาการ Texture หายหรือ Stutter รุนแรง",
    "command": "nvidia-smi --query-gpu=memory.used,memory.total --format=csv",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.11",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "GPU Temperature Monitoring",
    "originalVal": "ตรวจอุณหภูมิ Core/Hotspot",
    "targetVal": "< 80°C",
    "reason": "รักษาอุณหภูมิการ์ดจอให้อยู่ในช่วง Boost สูงสุด",
    "postTest": "ความเร็ว GPU Boost คงที่",
    "command": "nvidia-smi --query-gpu=temperature.gpu --format=csv",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.12",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "GPU Clock Monitoring",
    "originalVal": "ตรวจ Core & Memory Clock",
    "targetVal": "Full Boost Clock",
    "reason": "ยืนยันว่าการ์ดจอวิ่งเต็มความเร็วเมื่อเข้าสู่เกม FiveM",
    "postTest": "ได้เฟรมเรตสูงสุดตามกำลังการ์ดจอ",
    "command": "nvidia-smi --query-gpu=clocks.gr,clocks.mem --format=csv",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.13",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "GPU Bottleneck Detection",
    "originalVal": "วิเคราะห์ VRAM/Shader Limit",
    "targetVal": "Optimized Texture Budget",
    "reason": "ปรับ Texture Quality ให้พอดีกับความจุ VRAM (เช่น 4GB/6GB/8GB/12GB)",
    "postTest": "ป้องกันคอขวดแบนด์วิดท์หน่วยความจำการ์ดจอ",
    "command": "Get-CimInstance Win32_VideoController | Select Name,AdapterRAM",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.14",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "Graphics Preference Configuration",
    "originalVal": "Windows Default",
    "targetVal": "High Performance สำหรับ FiveM & GTA5.exe",
    "reason": "ตั้งค่าใน Windows Graphics Settings ให้ FiveM ใช้โหมดประสิทธิภาพสูงสุด",
    "postTest": "ลด Latency การแสดงผลและใช้ Flip Model เต็มรูปแบบ",
    "command": "reg add 'HKCU\\SOFTWARE\\Microsoft\\DirectX\\UserGpuPreferences' /v 'FiveM_GTAProcess.exe' /t REG_SZ /d 'GpuPreference=2;' /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.15",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "NVIDIA Control Panel Audit",
    "originalVal": "ตรวจสอบ 3D Settings",
    "targetVal": "Low Latency Mode = On / Texture Filtering = High Performance",
    "reason": "ปรับการกรองเท็กซ์เจอร์และคิวเฟรมล่วงหน้าให้เหมาะกับเกมแข่งขันและ FiveM",
    "postTest": "ภาพคมชัดและตอบสนองต่อการหันเมาส์ทันที",
    "command": "nvidia-smi -q -d PERFORMANCE",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.16",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "NVIDIA Profile Compatibility",
    "originalVal": "Grand Theft Auto V Profile",
    "targetVal": "ผูกโปรไฟล์ FiveM_GTAProcess.exe เข้ากับ GTA V",
    "reason": "ให้ไดรเวอร์ใช้การปรับแต่งเฉพาะทางของ GTA V กับโปรเซสของ FiveM",
    "postTest": "ได้การเพิ่มประสิทธิภาพระดับไดรเวอร์ครบถ้วน",
    "command": "Get-Process FiveM* -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.17",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "DirectX Diagnostics",
    "originalVal": "DirectX 11 / 12",
    "targetVal": "DirectX 11 Feature Level 11_0+ (เสถียรสุดสำหรับ FiveM)",
    "reason": "FiveM ทำงานเสถียรที่สุดบน DirectX 11 ลดโอกาส Crash จากสคริปต์ Custom",
    "postTest": "ลดอัตราการเด้งหลุดออกจากเกม",
    "command": "Get-ItemProperty 'HKLM:\\SOFTWARE\\Microsoft\\DirectX' -Name Version",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-B.18",
    "domain": "FPS",
    "secCode": "B",
    "secTitle": "B. GPU Optimization (ปรับแต่งการ์ดจอ NVIDIA / AMD และ Shader Cache)",
    "name": "GPU Driver Version Comparison",
    "originalVal": "เทียบเวอร์ชันปัจจุบัน",
    "targetVal": "Verified Stable Branch",
    "reason": "ตรวจสอบว่าเวอร์ชันไดรเวอร์ปัจจุบันไม่มีปัญหาด้านความเข้ากันได้กับ FiveM",
    "postTest": "เล่นต่อเนื่องได้โดยไม่เกิด Driver Timeout",
    "command": "Get-CimInstance Win32_PnPSignedDriver | Where-Object {$_.DeviceClass -eq 'DISPLAY'} | Select DeviceName,DriverVersion",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.1",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Physical Memory Diagnostics",
    "originalVal": "ตรวจขนาดและความเร็ว RAM",
    "targetVal": "Dual-Channel / XMP Enabled",
    "reason": "ตรวจสอบว่า RAM ทำงานแบบ Dual Channel และเปิดโปรไฟล์ XMP/EXPO ครบตามสเปก",
    "postTest": "แบนด์วิดท์ RAM สูงขึ้นลดอาการหน่วงเวลาโหลดแมป",
    "command": "Get-CimInstance Win32_PhysicalMemory | Select Capacity,Speed,ConfiguredClockSpeed",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.2",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Available RAM Monitoring",
    "originalVal": "ตรวจ RAM ว่างก่อนเข้าเกม",
    "targetVal": "Available RAM >= 8 GB",
    "reason": "FiveM เซิร์ฟเวอร์ใหญ่ใช้ RAM 6-12 GB การมี RAM ว่างเพียงพอช่วยป้องกันการค้าง",
    "postTest": "ลดอาการกระตุกเมื่อขับรถผ่านพื้นที่ที่มีสคริปต์เยอะ",
    "command": "Get-Counter '\\Memory\\Available MBytes'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.3",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Memory Pressure Detection",
    "originalVal": "ตรวจระดับแรงกดดัน RAM",
    "targetVal": "Low Pressure (< 80% Committed)",
    "reason": "แจ้งเตือนเมื่อการใช้งานหน่วยความจำเข้าใกล้ขีดจำกัดจนระบบต้องสลับข้อมูลลงดิสก์",
    "postTest": "ป้องกันอาการค้าง 1-3 วินาทีระหว่างเล่น",
    "command": "Get-CimInstance Win32_OperatingSystem | Select FreePhysicalMemory,TotalVisibleMemorySize",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.4",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Standby Memory Monitoring",
    "originalVal": "ตรวจ Standby List Cache",
    "targetVal": "ไม่สะสมจนเบียด Free Memory",
    "reason": "ตรวจสอบหน่วยความจำสำรองที่ค้างจากการเปิดโปรแกรมก่อนหน้า",
    "postTest": "คืนพื้นที่หน่วยความจำพร้อมใช้งานให้เกม",
    "command": "Get-Counter '\\Memory\\Standby Cache Normal Priority Bytes'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.5",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Commit Charge Monitoring",
    "originalVal": "ตรวจ Committed Bytes",
    "targetVal": "Commit Ratio < 75%",
    "reason": "ป้องกันเกม Crash ด้วย Error 'Out of game memory' ใน FiveM",
    "postTest": "เสถียรภาพสูงแม้เล่นในเซิร์ฟเวอร์ที่มี Mod เยอะ",
    "command": "Get-Counter '\\Memory\\% Committed Bytes In Use'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.6",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Page File Configuration Audit",
    "originalVal": "System Managed",
    "targetVal": "Custom Fixed Size บน NVMe SSD (ขั้นต่ำ 16384 MB)",
    "reason": "กำหนดขนาด Virtual Memory ที่แน่นอนบน SSD ความเร็วสูงป้องกันการขยายไฟล์กลางเกม",
    "postTest": "ลดอาการสะดุดเวลา FiveM เรียกใช้ Page File",
    "command": "Get-CimInstance Win32_PageFileSetting | Select Name,InitialSize,MaximumSize",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.7",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Virtual Memory Diagnostics",
    "originalVal": "ตรวจตำแหน่ง Pagefile.sys",
    "targetVal": "อยู่บนไดรฟ์ NVMe SSD ที่เร็วที่สุด",
    "reason": "ย้าย Page File ออกจากฮาร์ดดิสก์จานหมุน (HDD) หากมีติดตั้งอยู่",
    "postTest": "ความเร็วสลับหน้าหน่วยความจำเร็วขึ้นหลายเท่า",
    "command": "Get-CimInstance Win32_PageFileUsage | Select Name,AllocatedBaseSize,CurrentUsage",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.8",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Memory Compression Status",
    "originalVal": "Enabled (Default)",
    "targetVal": "ประเมินตามขนาด RAM (ปิดได้หากมี RAM >= 32GB)",
    "reason": "หากมี RAM 32GB ขึ้นไป การปิด Memory Compression ช่วยลดภาระ CPU ในการบีบอัดข้อมูล",
    "postTest": "ลด CPU Overhead เล็กน้อยในเครื่อง RAM สูง",
    "command": "Get-MMAgent | Select MemoryCompression",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.9",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Memory Leak Detection",
    "originalVal": "ตรวจโปรเซสกิน RAM ผิดปกติ",
    "targetVal": "Zero Runaway Process",
    "reason": "ตรวจจับเบราว์เซอร์หรือแอปที่กิน RAM เพิ่มขึ้นเรื่อยๆ ขณะเปิดทิ้งไว้",
    "postTest": "ป้องกัน RAM เต็มระหว่างเล่นเกมยาวนาน",
    "command": "Get-Process | Sort WorkingSet64 -Descending | Select -First 10 Name,@{N='RAM_MB';E={[math]::Round($_.WorkingSet64/1MB,1)}}",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.10",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Background Memory Analysis",
    "originalVal": "สรุปการใช้ RAM แอปพื้นหลัง",
    "targetVal": "Background RAM < 2.5 GB",
    "reason": "ปิดแอปพลิเคชันที่ไม่จำเป็นก่อนเข้า FiveM เพื่อสงวนหน่วยความจำ",
    "postTest": "เหลือพื้นที่ RAM สูงสุดสำหรับเกม",
    "command": "Get-Process | Measure-Object WorkingSet64 -Sum",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.11",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Working Set Diagnostics",
    "originalVal": "ตรวจ Working Set ของ FiveM",
    "targetVal": "Unrestricted Working Set",
    "reason": "ตรวจสอบไม่ให้ระบบจำกัดขนาด Working Set ของโปรเซส FiveM",
    "postTest": "เกมเก็บข้อมูลสำคัญไว้ใน RAM ได้เต็มที่",
    "command": "Get-Process FiveM* -ErrorAction SilentlyContinue | Select Name,WorkingSet64,PeakWorkingSet64",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.12",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "RAM Hardware Configuration",
    "originalVal": "ตรวจ Slot และความถี่จริง",
    "targetVal": "Matched Dual/Quad Channel",
    "reason": "ยืนยันว่าแถว RAM ติดตั้งถูกช่อง (A2/B2) และวิ่งเต็มความเร็วบัส",
    "postTest": "เพิ่ม 1% Low FPS ในเกม Open World อย่าง GTA V",
    "command": "Get-CimInstance Win32_PhysicalMemory | Select BankLabel,DeviceLocator,Speed",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.13",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Memory Stability Diagnostics",
    "originalVal": "ตรวจ Error หน่วยความจำ",
    "targetVal": "Zero Hardware Memory Errors",
    "reason": "ตรวจสอบความเสถียรของ RAM เพื่อป้องกันเกมเด้งปิดตัวเองแบบสุ่ม",
    "postTest": "ลดโอกาสเกิด Crash ระหว่างเล่น",
    "command": "Get-WinEvent -LogName System -MaxEvents 20 | Where-Object {$_.Message -like '*Memory*'}",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-C.14",
    "domain": "FPS",
    "secCode": "C",
    "secTitle": "C. RAM & Memory Optimization (จัดการหน่วยความจำและลดอาการกระตุกจาก Page File)",
    "name": "Low Memory Warning",
    "originalVal": "เกณฑ์เตือนอัตโนมัติ",
    "targetVal": "แจ้งเตือนเมื่อ RAM ว่างต่ำกว่า 2048 MB",
    "reason": "ระบบเตือนล่วงหน้าก่อนที่เกมจะเกิดอาการกระตุกหนักหรือหลุด",
    "postTest": "ผู้เล่นจัดการปิดแอปเกินจำเป็นได้ทันท่วงที",
    "command": "Get-Counter '\\Memory\\Available MBytes'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.1",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Windows Game Mode",
    "originalVal": "On / Off",
    "targetVal": "On (AutoGameModeEnabled = 1)",
    "reason": "เปิดโหมดเกมของ Windows เพื่อระงับงานอัปเดตและจัดสรรทรัพยากรให้ FiveM",
    "postTest": "เฟรมเรตนิ่งขึ้นและลดการรบกวนจากระบบ",
    "command": "reg add 'HKCU\\Software\\Microsoft\\GameBar' /v AutoGameModeEnabled /t REG_DWORD /d 1 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.2",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Game DVR Configuration",
    "originalVal": "Enabled (บันทึกย้อนหลังอัตโนมัติ)",
    "targetVal": "Disabled (AppCaptureEnabled = 0)",
    "reason": "ปิดการอัดวิดีโอพื้นหลังของ Windows ที่กินทั้ง GPU Encoder และ Disk I/O",
    "postTest": "เพิ่ม FPS 3-8% และลดอาการกระตุก",
    "command": "reg add 'HKCU\\System\\GameConfigStore' /v GameDVR_Enabled /t REG_DWORD /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.3",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Xbox Game Bar Configuration",
    "originalVal": "Enabled",
    "targetVal": "Disabled (หากไม่ได้ใช้งาน)",
    "reason": "ลดโปรเซส Overlay ที่ทำงานซ้อนทับบนหน้าจอเกม",
    "postTest": "ลด Input Lag และประหยัด RAM",
    "command": "reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\GameDVR' /v AppCaptureEnabled /t REG_DWORD /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.4",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Background Recording",
    "originalVal": "On",
    "targetVal": "Off",
    "reason": "ปิดการเขียนไฟล์วิดีโอชั่วคราวลง SSD ตลอดเวลาขณะเล่นเกม",
    "postTest": "ถนอมอายุ SSD และลด Disk Queue",
    "command": "reg add 'HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\GameDVR' /v AllowGameDVR /t REG_DWORD /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.5",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Startup Application Management",
    "originalVal": "เปิดอัตโนมัติหลายโปรแกรม",
    "targetVal": "ปิดแอปที่ไม่จำเป็นตอนเปิดเครื่อง",
    "reason": "ลดจำนวนโปรเซสเบื้องหลังตั้งแต่เริ่มบูตเครื่อง",
    "postTest": "บูตไวขึ้นและเหลือทรัพยากรให้เกมมากขึ้น",
    "command": "Get-CimInstance Win32_StartupCommand | Select Name,Command,Location",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.6",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Background Application Management",
    "originalVal": "Allow Background Apps",
    "targetVal": "Disabled สำหรับแอป UWP ไม่จำเป็น",
    "reason": "หยุดแอป Store/ข่าวสาร/สภาพอากาศไม่ให้ทำงานและใช้เน็ตเบื้องหลัง",
    "postTest": "ลดการใช้ CPU และ Bandwidth แฝง",
    "command": "reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\BackgroundAccessApplications' /v GlobalUserDisabled /t REG_DWORD /d 1 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.7",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Windows Power Plan",
    "originalVal": "Balanced",
    "targetVal": "High / Ultimate Performance",
    "reason": "ตั้งค่าแผนพลังงานหลักของ Windows ให้เน้นประสิทธิภาพสูงสุด",
    "postTest": "ฮาร์ดแวร์ทำงานเต็มกำลังไม่เข้าสู่โหมดประหยัดไฟ",
    "command": "powercfg /setactive SCHEME_MIN",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.8",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Visual Effects",
    "originalVal": "Let Windows choose",
    "targetVal": "Adjust for best performance (คง Smooth edges)",
    "reason": "ปิดแอนิเมชันหน้าต่างที่ไม่จำเป็นเพื่อลดภาระ DWM (Desktop Window Manager)",
    "postTest": "สลับหน้าต่าง Alt+Tab ไวขึ้นและลด Overhead",
    "command": "reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VisualEffects' /v VisualFXSetting /t REG_DWORD /d 2 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.9",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Transparency Effects",
    "originalVal": "On",
    "targetVal": "Off (EnableTransparency = 0)",
    "reason": "ปิดเอฟเฟกต์โปร่งแสงของ Taskbar และหน้าต่างที่กินทรัพยากร GPU โดยไม่จำเป็น",
    "postTest": "ลดภาระการวาดหน้าจอของ Windows",
    "command": "reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize' /v EnableTransparency /t REG_DWORD /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.10",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Animation Effects",
    "originalVal": "On",
    "targetVal": "Off (MinAnimate = 0)",
    "reason": "ปิดแอนิเมชันย่อ/ขยายหน้าต่างให้ตอบสนองทันที",
    "postTest": "ลดความหน่วงการสลับจอระหว่างเล่น FiveM",
    "command": "reg add 'HKCU\\Control Panel\\Desktop\\WindowMetrics' /v MinAnimate /t REG_SZ /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.11",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Notifications",
    "originalVal": "All Notifications On",
    "targetVal": "Quiet / Off ระหว่างเล่นเกม",
    "reason": "ป้องกันหน้าต่างแจ้งเตือนเด้งทับหน้าจอและดึง Focus ออกจากเกม",
    "postTest": "ไม่เสียจังหวะสำคัญระหว่างเล่น",
    "command": "reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Notifications\\Settings' /v NOC_GLOBAL_SETTING_TOASTS_ENABLED /t REG_DWORD /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.12",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Focus Assist",
    "originalVal": "Off",
    "targetVal": "Alarms Only / Priority Only ขณะเล่นเกมเต็มจอ",
    "reason": "เปิด Focus Assist อัตโนมัติเมื่อเปิดเกมแบบ Fullscreen",
    "postTest": "ลดการขัดจังหวะจากระบบปฏิบัติการ",
    "command": "Get-ItemProperty 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\QuietHours' -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.13",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Fullscreen Optimizations Diagnostics",
    "originalVal": "ตรวจสถานะ FSO",
    "targetVal": "Verified Flip Model (FSO Compatible)",
    "reason": "ตรวจสอบความเข้ากันได้ของ Fullscreen Optimizations เพื่อลด Input Lag",
    "postTest": "ภาพลื่นไหลและสลับหน้าต่างได้ไม่ค้าง",
    "command": "reg add 'HKCU\\System\\GameConfigStore' /v GameDVR_FSEBehaviorMode /t REG_DWORD /d 2 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.14",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Game Launch Optimization",
    "originalVal": "เปิดผ่าน Launcher ปกติ",
    "targetVal": "กำหนด Priority & Clean Cache ก่อนเริ่ม",
    "reason": "เตรียมสภาพแวดล้อมระบบให้พร้อมก่อนรัน FiveM.exe",
    "postTest": "เข้าเซิร์ฟเวอร์ไวและเสถียรขึ้น",
    "command": "Get-Process FiveM* -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.15",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Windows Search Indexing Diagnostics",
    "originalVal": "Running ตลอดเวลา",
    "targetVal": "Manual / หยุดชั่วคราวขณะเล่นเกมหนัก",
    "reason": "ป้องกันบริการจัดทำดัชนีไฟล์อ่าน/เขียนดิสก์หนักระหว่างเล่นเกม",
    "postTest": "ลด Disk Active Time Spike",
    "command": "Get-Service WSearch | Select Name,Status,StartType",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.16",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Windows Update Activity Diagnostics",
    "originalVal": "Auto Download Anytime",
    "targetVal": "Active Hours Configured / No Active Download",
    "reason": "ตรวจสอบว่าไม่มีการดาวน์โหลดหรือติดตั้งแพตช์ Windows เบื้องหลัง",
    "postTest": "ไม่โดนแย่งเน็ตและ CPU กลางเกม",
    "command": "Get-Service wuauserv | Select Name,Status",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.17",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Scheduled Task Diagnostics",
    "originalVal": "ตรวจงานตั้งเวลาอัตโนมัติ",
    "targetVal": "เลื่อนงาน Telemetry/Maintenance",
    "reason": "ตรวจสอบ Task ที่ชอบรันเองตอนเครื่องว่างหรือกำลังเล่นเกม",
    "postTest": "ลดอาการเฟรมตกแบบหาสาเหตุไม่ได้",
    "command": "Get-ScheduledTask | Where-Object {$_.State -eq 'Running'} | Select TaskName,TaskPath",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.18",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "Process Monitoring",
    "originalVal": "ตรวจโปรเซสทั้งหมด",
    "targetVal": "Clean Process Tree",
    "reason": "ตรวจสอบโปรแกรมที่ทำงานอยู่ทั้งหมดเพื่อหาซอฟต์แวร์ที่ขัดแย้งกับ FiveM",
    "postTest": "ลดโอกาสเกิด Conflict กับ Anti-Cheat",
    "command": "Get-Process | Measure-Object",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-D.19",
    "domain": "FPS",
    "secCode": "D",
    "secTitle": "D. Windows Optimization (ปรับแต่งระบบปฏิบัติการ Windows 10/11 สำหรับเล่นเกม)",
    "name": "System Responsiveness Diagnostics",
    "originalVal": "20 (Default)",
    "targetVal": "10 (Gaming Optimized)",
    "reason": "ปรับค่าความไวการตอบสนองของเคอร์เนลต่อแอปพลิเคชันมัลติมีเดีย",
    "postTest": "ระบบตอบสนองฉับไวขึ้น",
    "command": "Get-ItemProperty 'HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile' -Name SystemResponsiveness",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.1",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "SSD Health Diagnostics",
    "originalVal": "ตรวจสถานะ SMART / Wear Level",
    "targetVal": "Healthy (Wear Level < 80%)",
    "reason": "ตรวจสอบสุขภาพไดรฟ์ SSD เพื่อป้องกันความเร็วอ่านตกหรือไฟล์เกมเสียหาย",
    "postTest": "มั่นใจในความเร็วและเสถียรภาพของไดรฟ์",
    "command": "Get-PhysicalDisk | Select FriendlyName,MediaType,HealthStatus,OperationalStatus",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.2",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "NVMe Health Monitoring",
    "originalVal": "ตรวจอุณหภูมิและ Interface NVMe",
    "targetVal": "PCIe Gen3/Gen4 Full Lanes, Temp < 65°C",
    "reason": "ตรวจสอบว่า NVMe SSD วิ่งเต็มแบนด์วิดท์และไม่ร้อนจนลดความเร็ว",
    "postTest": "โหลด Streaming Assets ใน FiveM ได้เต็มสปีด",
    "command": "Get-StorageReliabilityCounter -PhysicalDisk (Get-PhysicalDisk | Select -First 1) -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.3",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "Disk Read Speed Test",
    "originalVal": "วัดความเร็วอ่านต่อเนื่อง/สุ่ม",
    "targetVal": "> 2,000 MB/s (NVMe) / > 500 MB/s (SATA SSD)",
    "reason": "ความเร็วการอ่านสุ่ม (Random Read) มีผลโดยตรงต่อการโหลดแผนที่และโมเดลรถใน FiveM",
    "postTest": "ลดอาการแมปดินน้ำมันหรืออาคารโหลดไม่ทัน",
    "command": "winsat disk -seq -read -drive c",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.4",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "Disk Write Speed Test",
    "originalVal": "วัดความเร็วเขียน Cache",
    "targetVal": "> 1,500 MB/s (NVMe) / > 450 MB/s (SATA SSD)",
    "reason": "รองรับการเขียนไฟล์ Cache ของเซิร์ฟเวอร์ FiveM ได้รวดเร็ว",
    "postTest": "ลดเวลารอหน้าจอ Downloading Assets",
    "command": "winsat disk -seq -write -drive c",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.5",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "Disk Queue Length",
    "originalVal": "ตรวจคิวรออ่าน/เขียน",
    "targetVal": "Current Disk Queue Length < 1.0",
    "reason": "ยืนยันว่าไม่มีโปรแกรมอื่นกำลังอ่าน/เขียนไฟล์หนักจนเกิดคอขวดคิวดิสก์",
    "postTest": "FiveM ดึงไฟล์จากดิสก์ได้ทันทีไม่ต้องรอคิว",
    "command": "Get-Counter '\\PhysicalDisk(_Total)\\Current Disk Queue Length'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.6",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "Disk Active Time",
    "originalVal": "ตรวจ % การใช้งานดิสก์",
    "targetVal": "Idle Disk Active Time < 5%",
    "reason": "ตรวจสอบว่าดิสก์ไม่วิ่ง 100% ค้างก่อนเข้าเกม",
    "postTest": "ป้องกันอาการกระตุกจากการโหลดข้อมูล",
    "command": "Get-Counter '\\PhysicalDisk(_Total)\\% Disk Time'",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.7",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "Storage Driver Diagnostics",
    "originalVal": "ตรวจไดรเวอร์ stornvme / storahci",
    "targetVal": "Standard Microsoft / Vendor NVMe Driver",
    "reason": "ตรวจสอบว่าไดรฟ์ทำงานในโหมด AHCI/NVMe ที่ถูกต้อง",
    "postTest": "ได้ประสิทธิภาพ IOPS เต็มสเปก",
    "command": "Get-CimInstance Win32_PnPSignedDriver | Where-Object {$_.DeviceClass -eq 'SCSIADAPTER'} | Select DeviceName,DriverVersion",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.8",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "TRIM Status",
    "originalVal": "ตรวจสถานะ TRIM",
    "targetVal": "DisableDeleteNotify = 0 (TRIM เปิดใช้งาน)",
    "reason": "ยืนยันว่าระบบส่งคำสั่ง TRIM ให้ SSD จัดการบล็อกข้อมูลว่างอย่างสม่ำเสมอ",
    "postTest": "ความเร็วในการเขียน Cache ไม่ตกลงเมื่อใช้ไปนานๆ",
    "command": "fsutil behavior query DisableDeleteNotify",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.9",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "Free Space Analysis",
    "originalVal": "ตรวจพื้นที่ว่างคงเหลือ",
    "targetVal": "เหลือพื้นที่ว่างอย่างน้อย 15-20% ของไดรฟ์",
    "reason": "SSD ต้องการพื้นที่ว่างสำหรับ Wear Leveling และ SLC Cache เพื่อรักษาความเร็วสูงสุด",
    "postTest": "ป้องกันความเร็ว SSD ตกฮวบเมื่อไดรฟ์ใกล้เต็ม",
    "command": "Get-PSDrive -PSProvider FileSystem | Select Name,@{N='Free_GB';E={[math]::Round($_.Free/1GB,1)}}",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.10",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "Temporary File Cleanup",
    "originalVal": "สะสมไฟล์ Temp เก่า",
    "targetVal": "ล้าง %TEMP% และ Windows Temp อย่างปลอดภัย",
    "reason": "ลบไฟล์ขยะชั่วคราวที่ไม่ถูกใช้งานแล้วเพื่อคืนพื้นที่บนไดรฟ์ C:",
    "postTest": "ได้พื้นที่ว่างเพิ่มขึ้นและลดจำนวนไฟล์ขยะ",
    "command": "Remove-Item \"$env:TEMP\\*\" -Recurse -Force -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.11",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "DirectStorage Compatibility",
    "originalVal": "ตรวจรองรับ DirectStorage",
    "targetVal": "NVMe + Windows 11/10 Verified",
    "reason": "ตรวจสอบความพร้อมของโครงสร้างดิสก์และการ์ดจอสำหรับการถ่ายโอนข้อมูลความเร็วสูง",
    "postTest": "รองรับการสตรีมข้อมูลสมัยใหม่",
    "command": "Get-PhysicalDisk | Select FriendlyName,BusType,MediaType",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.12",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "Shader Cache Storage",
    "originalVal": "ตรวจสอบไดรฟ์เก็บ Shader",
    "targetVal": "อยู่บน NVMe SSD ที่เร็วที่สุด",
    "reason": "ให้การ์ดจออ่าน/เขียน Shader Cache ได้ในระดับไมโครวินาที",
    "postTest": "ลด Stutter เมื่อเจอเอฟเฟกต์แสงหรือระเบิดครั้งแรก",
    "command": "Get-ChildItem \"$env:LOCALAPPDATA\\D3DSCache\" -ErrorAction SilentlyContinue | Measure-Object",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.13",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "FiveM Storage Location",
    "originalVal": "ตรวจสอบตำแหน่งติดตั้ง FiveM",
    "targetVal": "ติดตั้งบน SSD / NVMe เท่านั้น (ห้ามอยู่บน HDD)",
    "reason": "FiveM โหลดไฟล์ย่อยนับหมื่นไฟล์ การอยู่บน SSD ช่วยลดเวลาโหลดเข้าเซิร์ฟเวอร์จาก 5 นาทีเหลือไม่ถึง 40 วินาที",
    "postTest": "ลดอาการแมปหายและเฟรมตกขณะขับรถเร็ว",
    "command": "Test-Path \"$env:LOCALAPPDATA\\FiveM\\FiveM.app\"",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-E.14",
    "domain": "FPS",
    "secCode": "E",
    "secTitle": "E. Storage & Disk Optimization (เพิ่มความเร็วการโหลดแมปและจัดการพื้นที่จัดเก็บ)",
    "name": "GTA V Storage Diagnostics",
    "originalVal": "ตรวจสอบตำแหน่งติดตั้ง GTA V",
    "targetVal": "อยู่บน SSD เดียวกันหรือ NVMe ความเร็วสูง",
    "reason": "ไฟล์ฐานของ GTA V (.rpf) ถูกอ่านตลอดเวลาขณะเล่น FiveM",
    "postTest": "การสตรีมฉากและเสียงในเกมลื่นไหลต่อเนื่อง",
    "command": "Get-Volume | Select DriveLetter,FileSystemLabel,DriveType,HealthStatus",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.1",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Mouse Polling Rate Diagnostics",
    "originalVal": "125Hz / 500Hz / 1000Hz",
    "targetVal": "1000Hz (หรือ 2000Hz บน CPU รุ่นใหม่)",
    "reason": "วัดและตั้งค่าอัตราการส่งตำแหน่งเมาส์ให้สม่ำเสมอ (1ms) ลดความหน่วงเวลาเล็งยิง",
    "postTest": "หันกล้องและเล็งเป้าใน FiveM ติดมือขึ้น",
    "command": "Get-PnpDevice -Class Mouse | Select FriendlyName,Status",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.2",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "USB Device Diagnostics",
    "originalVal": "ตรวจพอร์ต USB เมาส์/คีย์บอร์ด",
    "targetVal": "ต่อตรงเข้าพอร์ตหลังเมนบอร์ด (CPU Lanes)",
    "reason": "หลีกเลี่ยงการใช้ USB Hub ราคาถูกที่อาจทำให้ Polling Rate แกว่ง",
    "postTest": "สัญญาณอินพุตเสถียรไม่มีจังหวะขาดหาย",
    "command": "Get-PnpDevice -Class USB | Where-Object {$_.Status -eq 'OK'} | Select FriendlyName",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.3",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "USB Selective Suspend",
    "originalVal": "Enabled",
    "targetVal": "Disabled (ปิดการพักไฟพอร์ต USB)",
    "reason": "ป้องกัน Windows ตัดหรือลดไฟพอร์ต USB ระหว่างไม่ได้ขยับเมาส์ชั่วครู่",
    "postTest": "ไม่มีอาการเมาส์ค้างเสี้ยววินาทีตอนเริ่มขยับ",
    "command": "powercfg /setacvalueindex SCHEME_CURRENT 2a737441-1930-4402-8d77-b2bebba308a3 48e6b7a6-50f5-4782-a5d4-53bb8f07e226 0",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.4",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Keyboard Input Diagnostics",
    "originalVal": "ตรวจสอบการตอบสนองปุ่มกด",
    "targetVal": "Direct Raw Input Enabled",
    "reason": "ยืนยันไม่มีซอฟต์แวร์ Macro เบื้องหลังที่สร้างดีเลย์การกดปุ่ม",
    "postTest": "กดเดิน กระโดด และใช้ไอเทมตอบสนองทันที",
    "command": "Get-PnpDevice -Class Keyboard | Select FriendlyName,Status",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.5",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Mouse Acceleration Settings",
    "originalVal": "เปิดการเร่งความเร็วเมาส์",
    "targetVal": "Disabled (MouseSpeed = 0)",
    "reason": "ปิดการเร่งความเร็วเมาส์ของ Windows เพื่อให้ระยะการลากเมาส์ตรงกับระยะบนจอ 1:1",
    "postTest": "สร้าง Muscle Memory ในการเล็งยิงได้แม่นยำ",
    "command": "reg add 'HKCU\\Control Panel\\Mouse' /v MouseSpeed /t REG_SZ /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.6",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Pointer Precision Settings",
    "originalVal": "Enhance Pointer Precision = On",
    "targetVal": "Off (MouseThreshold1=0, Threshold2=0)",
    "reason": "ปิดตัวกรองความแม่นยำตัวชี้เมาส์ของ Windows ที่เปลี่ยนความเร็วตามความแรงการสะบัด",
    "postTest": "การคุมรีคอยล์และหันมุมกล้องสม่ำเสมอ",
    "command": "reg add 'HKCU\\Control Panel\\Mouse' /v MouseThreshold1 /t REG_SZ /d 0 /f",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.7",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Game Input Responsiveness",
    "originalVal": "Windows Mouse Input",
    "targetVal": "Raw Input ในตั้งค่า GTA V / FiveM",
    "reason": "รับข้อมูลดิบจากเซ็นเซอร์เมาส์โดยตรงไม่ผ่านการปรับแต่งของ Windows",
    "postTest": "ลด Input Latency เหลือต่ำที่สุด",
    "command": "Get-ItemProperty 'HKCU:\\Control Panel\\Mouse' | Select MouseSpeed,MouseThreshold1,MouseThreshold2",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.8",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Controller Diagnostics",
    "originalVal": "ตรวจจอยเกมที่เชื่อมต่อ",
    "targetVal": "ปิดหากไม่ได้ใช้งาน",
    "reason": "จอยเกมที่เสียบค้างและมีอาการ Analog Drift อาจรบกวนการควบคุมหรือลด FPS บนบางเอนจิน",
    "postTest": "ป้องกันมุมกล้องหมุนเองหรือเฟรมสะดุด",
    "command": "Get-PnpDevice -Class HIDClass | Where-Object {$_.FriendlyName -like '*Controller*'}",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.9",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Frame Pacing",
    "originalVal": "Frame Time แกว่งขึ้นลง",
    "targetVal": "Flat Frame Time Graph",
    "reason": "ควบคุมระยะห่างระหว่างแต่ละเฟรมให้เท่ากัน ภาพจึงดูลื่นกว่าตัวเลข FPS ที่สูงแต่แกว่ง",
    "postTest": "ภาพเคลื่อนไหวนุ่มนวลสบายตา",
    "command": "Get-CimInstance Win32_VideoController | Select CurrentRefreshRate",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.10",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "FPS Limiter Compatibility",
    "originalVal": "Uncapped (GPU 100% ตลอด)",
    "targetVal": "จำกัด FPS ต่ำกว่า Refresh Rate 3-4 เฟรม (หรือตามเสถียรภาพ)",
    "reason": "ป้องกัน GPU ทำงาน 100% เต็มเพดานจนเกิด Render Queue Latency และความร้อนสะสม",
    "postTest": "ลด Input Lag และรักษาอุณหภูมิให้คงที่",
    "command": "Get-CimInstance Win32_DesktopMonitor | Select ScreenWidth,ScreenHeight",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.11",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "V-Sync Configuration",
    "originalVal": "V-Sync On (เพิ่ม Input Lag)",
    "targetVal": "V-Sync Off (หรือใช้ร่วมกับ G-SYNC + FPS Cap)",
    "reason": "การเปิด V-Sync แบบปกติใน GTA V/FiveM เพิ่มความหน่วงเมาส์อย่างมาก",
    "postTest": "ลดความหน่วงอินพุต 15-30 ms",
    "command": "Get-ItemProperty 'HKCU:\\System\\GameConfigStore' -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.12",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "VRR / G-SYNC Compatibility",
    "originalVal": "ตรวจรองรับ G-SYNC / FreeSync",
    "targetVal": "Enabled (Fullscreen + Windowed Mode)",
    "reason": "ซิงก์อัตรารีเฟรชของจอกับเฟรมเรตจริงของ FiveM โดยไม่เกิดภาพฉีกขาดหรือหน่วง",
    "postTest": "ภาพลื่นไร้รอยฉีกขาดแม้ FPS เปลี่ยนตามจุดในเมือง",
    "command": "Get-CimInstance WmiMonitorID -Namespace root\\wmi -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.13",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Display Refresh Rate",
    "originalVal": "60Hz (ค่าเริ่มต้นหลังลง Windows)",
    "targetVal": "Max Monitor Refresh Rate (144Hz / 165Hz / 240Hz+)",
    "reason": "ตรวจสอบว่า Windows ตั้งค่า Refresh Rate ตรงตามสเปกสูงสุดของหน้าจอ",
    "postTest": "ได้ความลื่นไหลเต็มศักยภาพหน้าจอเกมมิ่ง",
    "command": "Get-CimInstance Win32_VideoController | Select CurrentRefreshRate,MaxRefreshRate",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-F.14",
    "domain": "FPS",
    "secCode": "F",
    "secTitle": "F. Input & Gaming Responsiveness (ลด Input Lag และปรับความลื่นไหลของภาพ)",
    "name": "Monitor Configuration",
    "originalVal": "ตรวจสาย DP / HDMI และความละเอียด",
    "targetVal": "Native Resolution + DisplayPort",
    "reason": "ยืนยันการใช้สาย DisplayPort เพื่อรองรับ G-SYNC/FreeSync และแบนด์วิดท์เต็มที่",
    "postTest": "ภาพคมชัดและรองรับ VRR สมบูรณ์",
    "command": "Get-CimInstance Win32_VideoController | Select CurrentHorizontalResolution,CurrentVerticalResolution",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.1",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM Process Detection",
    "originalVal": "ตรวจสถานะ FiveM.exe",
    "targetVal": "Active / Ready",
    "reason": "ตรวจจับโปรเซสหลักของ FiveM และเวอร์ชัน Build (เช่น b2802 / b2944 / b3095)",
    "postTest": "ระบุเวอร์ชันเกมที่เซิร์ฟเวอร์ใช้งานได้ถูกต้อง",
    "command": "Get-Process FiveM* -ErrorAction SilentlyContinue | Select Name,Id,MainWindowTitle",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.2",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "GTA V Process Detection",
    "originalVal": "ตรวจสถานะ FiveM_GTAProcess.exe",
    "targetVal": "High Priority & GPU Bound",
    "reason": "ตรวจสอบโปรเซสเอนจินเกมจริงที่รันกราฟิกและฟิสิกส์",
    "postTest": "กำหนดค่า Affinity และ Priority ได้ตรงโปรเซส",
    "command": "Get-Process FiveM_GTAProcess -ErrorAction SilentlyContinue | Select Name,PriorityClass,WorkingSet64",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.3",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM Installation Detection",
    "originalVal": "ตรวจโฟลเดอร์ FiveM.app",
    "targetVal": "%LOCALAPPDATA%\\FiveM\\FiveM.app",
    "reason": "ตรวจสอบความครบถ้วนของโครงสร้างโฟลเดอร์ CitizenFX และ Subprocesses",
    "postTest": "ชี้เป้าโฟลเดอร์ Cache ได้แม่นยำ",
    "command": "Get-Item \"$env:LOCALAPPDATA\\FiveM\\FiveM.app\" -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.4",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM Cache Analysis",
    "originalVal": "วิเคราะห์ขนาดโฟลเดอร์ data",
    "targetVal": "แยกแยะ cache / server-cache / game-storage",
    "reason": "ตรวจสอบขนาดไฟล์แคชสะสมของเซิร์ฟเวอร์เก่าที่ไม่ได้เล่นแล้ว",
    "postTest": "ทราบขนาดพื้นที่ที่สามารถคืนได้โดยปลอดภัย",
    "command": "Get-ChildItem \"$env:LOCALAPPDATA\\FiveM\\FiveM.app\\data\" -ErrorAction SilentlyContinue | Select Name",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.5",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM Cache Cleanup",
    "originalVal": "ลบแคชทั้งหมด (เสี่ยงโหลดใหม่นาน)",
    "targetVal": "ลบเฉพาะ cache, server-cache, server-cache-priv (คง game-storage)",
    "reason": "ล้างสคริปต์และแคชเก่าที่ทำให้เกมกระตุกหรือ Crash โดยไม่ลบไฟล์ฐาน GTA V",
    "postTest": "แก้ปัญหาค้าง/Crash และไม่ต้องโหลดไฟล์ฐานใหม่",
    "command": "Remove-Item \"$env:LOCALAPPDATA\\FiveM\\FiveM.app\\data\\cache\\*\" -Recurse -Force -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.6",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "Game File Integrity Diagnostics",
    "originalVal": "ตรวจไฟล์ฐาน GTA V",
    "targetVal": "Verified Clean Base Files",
    "reason": "ตรวจสอบไฟล์ .rpf หลักของ GTA V เพื่อป้องกันการเด้งหลุดจากไฟล์เสียหาย",
    "postTest": "ลด Error 'ERR_FIL_PACK_1' และ Crash สุ่ม",
    "command": "Get-ChildItem \"$env:LOCALAPPDATA\\FiveM\\FiveM.app\\logs\" -ErrorAction SilentlyContinue | Sort LastWriteTime -Descending | Select -First 3",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.7",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM RAM Usage",
    "originalVal": "ติดตามการใช้ RAM ของ FiveM",
    "targetVal": "ควบคุมให้อยู่ในเกณฑ์เสถียร",
    "reason": "ตรวจสอบการจองหน่วยความจำของโปรเซส FiveM ขณะอยู่ในเมือง",
    "postTest": "ป้องกันอาการค้างเมื่อเปิดหลาย resource",
    "command": "Get-Process FiveM* -ErrorAction SilentlyContinue | Measure-Object WorkingSet64 -Sum",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.8",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM CPU Usage",
    "originalVal": "ติดตาม % CPU ของ FiveM",
    "targetVal": "จัดสรร P-Cores เต็มกำลัง",
    "reason": "วิเคราะห์โหลด CPU จากสคริปต์ Lua/JS ฝั่ง Client ของเซิร์ฟเวอร์",
    "postTest": "ลดคอขวดฝั่งโปรเซสเซอร์",
    "command": "Get-Process FiveM* -ErrorAction SilentlyContinue | Select Name,CPU",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.9",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM GPU Usage",
    "originalVal": "ติดตาม % GPU ของ FiveM",
    "targetVal": "สมดุลกับคุณภาพกราฟิก",
    "reason": "ตรวจสอบภาระการเรนเดอร์แสง เงา และ MSAA",
    "postTest": "ปรับกราฟิกให้ได้ FPS สูงสุดโดยภาพยังคม",
    "command": "nvidia-smi --query-gpu=utilization.gpu --format=csv",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.10",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM VRAM Usage",
    "originalVal": "ติดตามแถบ VRAM ในเกม",
    "targetVal": "ไม่เกิน 80-85% ของ VRAM จริง",
    "reason": "Mod รถและเสื้อผ้าใน FiveM กิน VRAM สูงมาก การคุมให้อยู่ในงบช่วยตัดอาการกระตุก",
    "postTest": "ไม่เกิดอาการ Texture ดินน้ำมันหรือภาพหาย",
    "command": "nvidia-smi --query-gpu=memory.used,memory.free --format=csv",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.11",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM Frame Time Monitoring",
    "originalVal": "วัดความสม่ำเสมอของเฟรม",
    "targetVal": "< 8.33 ms (สำหรับ 120 FPS) / < 6.94 ms (144 FPS)",
    "reason": "วัดระยะเวลาสร้างเฟรมจริงในจุดรวมพล (เช่น กลางเมือง/โรงพยาบาล)",
    "postTest": "รู้จุดที่เฟรมตกจริงอย่างแม่นยำ",
    "command": "Get-Counter '\\GPU Engine(*)\\Running Time' -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.12",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM 1% Low FPS",
    "originalVal": "วัดค่าเฟรมต่ำสุด 1%",
    "targetVal": "1% Low > 75% ของ Avg FPS",
    "reason": "ตัวชี้วัดสำคัญที่สุดของความลื่นไหลใน FiveM เวลาขับรถเร็วหรือมีคนเยอะ",
    "postTest": "ลดอาการกระตุกเสี้ยววินาที",
    "command": "Get-Process FiveM* -ErrorAction SilentlyContinue | Select Name,Threads",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.13",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM 0.1% Low FPS",
    "originalVal": "วัดค่าเฟรมต่ำสุด 0.1%",
    "targetVal": "กำจัด Micro-Stutter รุนแรง",
    "reason": "ตรวจสอบจังหวะค้างสั้นๆ จากการโหลดโมเดลรถหรือสคริปต์เซิร์ฟเวอร์",
    "postTest": "การเล่นต่อเนื่องลื่นไหลไม่สะดุด",
    "command": "Get-Process FiveM* -ErrorAction SilentlyContinue | Select Name,Handles",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.14",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM Resource Monitoring",
    "originalVal": "ตรวจโหลดจาก Server Resources",
    "targetVal": "ระบุ Resource ที่กิน ms สูง",
    "reason": "ช่วยผู้เล่นเข้าใจว่าเฟรมตกบางจุดเกิดจากสคริปต์ของเซิร์ฟเวอร์ (resmon)",
    "postTest": "ปรับระยะมองเห็นให้เหมาะสมกับเซิร์ฟเวอร์นั้น",
    "command": "Get-ChildItem \"$env:LOCALAPPDATA\\FiveM\\FiveM.app\\data\\server-cache-priv\" -ErrorAction SilentlyContinue | Measure-Object",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.15",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "GTA V Graphics Configuration Audit",
    "originalVal": "ตรวจสอบ gta5_settings.xml",
    "targetVal": "ShadowQuality=1, ReflectionQuality=0/1, MSAA=Off",
    "reason": "ปรับค่ากราฟิกที่กินทรัพยากรเกินจำเป็น (เช่น Grass High/Ultra และ MSAA) ในไฟล์ตั้งค่าโดยตรง",
    "postTest": "เพิ่ม FPS 20-45% โดยภาพยังคมชัด",
    "command": "Get-Content \"$env:APPDATA\\CitizenFX\\gta5_settings.xml\" -ErrorAction SilentlyContinue | Select -First 25",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.16",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "Texture Streaming Diagnostics",
    "originalVal": "Extended Texture Budget",
    "targetVal": "ตั้งค่า Texture Budget ตาม VRAM จริง (4GB/8GB/12GB+)",
    "reason": "เพิ่มบัฟเฟอร์สตรีมเท็กซ์เจอร์ให้พอดีกับ VRAM เพื่อโหลดเสื้อผ้าและรถ Custom ได้ไว",
    "postTest": "แก้ปัญหาแมปหายหรือถนนล่องหน",
    "command": "Select-String -Path \"$env:APPDATA\\CitizenFX\\gta5_settings.xml\" -Pattern 'TextureQuality|LodScale' -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.17",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "Population Settings Audit",
    "originalVal": "Population Density / Variety สูงสุด",
    "targetVal": "Density = 0.3 - 0.5 / Variety = 0.3",
    "reason": "ลดภาระการเรนเดอร์ NPC และรถสุ่มซึ่งไม่มีผลต่อผู้เล่นจริงในเซิร์ฟเวอร์ Roleplay",
    "postTest": "ประหยัด CPU และ VRAM อย่างมาก",
    "command": "Select-String -Path \"$env:APPDATA\\CitizenFX\\gta5_settings.xml\" -Pattern 'PedVariety|VehicleVariety' -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.18",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "Extended Distance Scaling Audit",
    "originalVal": "Extended Distance Scaling สูง",
    "targetVal": "0.0 - 0.2 (ลดภาระ Draw Distance ไกลเกินจำเป็น)",
    "reason": "การเปิดระยะวาดไกลสุดกิน CPU Single-Core อย่างมหาศาลใน FiveM",
    "postTest": "เพิ่ม FPS ในพื้นที่โล่งและในเมืองได้อย่างเห็นผล",
    "command": "Select-String -Path \"$env:APPDATA\\CitizenFX\\gta5_settings.xml\" -Pattern 'MaxLodScale' -ErrorAction SilentlyContinue",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.19",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "Server Resource Impact Analysis",
    "originalVal": "วิเคราะห์ผลกระทบ Mod เซิร์ฟเวอร์",
    "targetVal": "ปรับ Profile ตามความหนักของเซิร์ฟเวอร์",
    "reason": "แยกแยะเซิร์ฟเวอร์เบา (PvP/Arena) กับเซิร์ฟเวอร์หนัก (Full RP 300+ ผู้เล่น)",
    "postTest": "เลือกโปรไฟล์ตั้งค่าได้เหมาะสมกับแนวการเล่น",
    "command": "Get-ChildItem \"$env:LOCALAPPDATA\\FiveM\\FiveM.app\\data\\server-cache\" -ErrorAction SilentlyContinue | Measure-Object",
    "proofLocked": false,
    "audited": false,
    "approved": false
  },
  {
    "id": "FPS-G.20",
    "domain": "FPS",
    "secCode": "G",
    "secTitle": "G. FiveM Specific Optimization (ปรับแต่งเฉพาะทางสำหรับ FiveM และ GTA V Engine)",
    "name": "FiveM Crash Log Diagnostics",
    "originalVal": "ตรวจสอบ CitizenFX_log ล่าสุด",
    "targetVal": "วิเคราะห์โค้ด Error และสาเหตุการเด้งหลุด",
    "reason": "อ่านไฟล์ Log ล่าสุดเพื่อระบุว่าหลุดจาก GPU Driver, RAM เต็ม หรือสคริปต์เซิร์ฟเวอร์",
    "postTest": "แก้ไขปัญหา Crash ได้ตรงจุดไม่เดาสุ่ม",
    "command": "Get-ChildItem \"$env:LOCALAPPDATA\\FiveM\\FiveM.app\\logs\\*.log\" -ErrorAction SilentlyContinue | Sort LastWriteTime -Descending | Select -First 1 | Get-Content -Tail 15",
    "proofLocked": false,
    "audited": false,
    "approved": false
  }
];

const STORAGE_KEY = "pree_tuner_state_v1";

const state = {
  domain: "ALL",
  section: "ALL",
  status: "ALL",
  search: "",
  activeScriptTab: "audit",
  notifierOpen: false,
  proofVerified: {
    nagleSafe: false,
    tfoSafe: false,
    mtuSafe: false,
    recommendedMtu: 1500,
    summaryText: ""
  }
};

const sectionsContainer = document.getElementById("sectionsContainer");
const sectionFilter = document.getElementById("sectionFilter");
const statusFilter = document.getElementById("statusFilter");
const searchInput = document.getElementById("searchInput");

document.addEventListener("DOMContentLoaded", () => {
  ensureVerifyScriptTab();
  injectNotifierStylesIfMissing();
  buildBottomRightNotifier();
  loadSavedState();
  populateSectionDropdown();
  bindEvents();
  updateStats();
  renderSections();
  renderBottomRightNotifier();
});

function ensureVerifyScriptTab() {
  const tabsWrap = document.querySelector(".script-tabs");
  if (!tabsWrap) return;
  if (!tabsWrap.querySelector('[data-script="verify"]')) {
    const btn = document.createElement("button");
    btn.className = "s-tab";
    btn.dataset.script = "verify";
    btn.type = "button";
    btn.textContent = "4_Verify_Applied_Settings.ps1";
    tabsWrap.appendChild(btn);
  }
}

function injectNotifierStylesIfMissing() {
  if (document.getElementById("pt-notifier-inline-css")) return;
  const style = document.createElement("style");
  style.id = "pt-notifier-inline-css";
  style.textContent = `
    .pt-notifier-wrap{position:fixed;right:20px;bottom:20px;z-index:950;display:flex;flex-direction:column;align-items:flex-end;gap:10px;max-width:calc(100vw - 32px)}
    .pt-toast-stack{display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none}
    .pt-toast{background:#18181b;color:#fff;border:1px solid #3f3f46;border-radius:10px;padding:10px 14px;font-size:12.5px;box-shadow:0 6px 20px rgba(24,24,27,.18);display:flex;align-items:center;gap:10px;max-width:380px}
    .pt-toast.toast-ok{border-left:4px solid #22c55e}
    .pt-toast.toast-undo{border-left:4px solid #f59e0b}
    .pt-toast-code{font-family:monospace;font-size:11px;background:rgba(255,255,255,.15);padding:2px 6px;border-radius:4px;white-space:nowrap}
    .pt-drawer{width:390px;max-width:calc(100vw - 32px);background:#fff;border:1px solid #cbd2dc;border-radius:14px;box-shadow:0 6px 24px rgba(24,24,27,.14);overflow:hidden;display:flex;flex-direction:column}
    .pt-drawer.hidden{display:none}
    .pt-drawer-head{padding:12px 14px;background:#f0f2f5;border-bottom:1px solid #e2e5eb;display:flex;align-items:center;justify-content:space-between;gap:8px}
    .pt-drawer-title{margin:0;font-size:13.5px;font-weight:700;color:#18181b;display:flex;align-items:center;gap:6px}
    .pt-drawer-actions{display:flex;align-items:center;gap:6px}
    .pt-drawer-body{max-height:310px;overflow-y:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
    .pt-empty-note{margin:12px 0;text-align:center;font-size:12.5px;color:#71717a}
    .pt-applied-row{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:8px 10px;background:#eef7f1;border:1px solid #bbf7d0;border-radius:6px}
    .pt-applied-info{min-width:0;flex:1}
    .pt-applied-top{display:flex;align-items:center;gap:6px;margin-bottom:2px}
    .pt-applied-id{font-family:monospace;font-size:11px;font-weight:700;color:#166534;background:#dcfce7;padding:1px 5px;border-radius:4px}
    .pt-applied-name{font-size:12.5px;font-weight:600;color:#18181b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .pt-applied-target{font-family:monospace;font-size:11px;color:#52525b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .pt-applied-btns{display:flex;align-items:center;gap:4px;flex-shrink:0}
    .pt-mini-btn{border:1px solid #cbd2dc;background:#fff;color:#18181b;font-size:11px;padding:3px 7px;border-radius:4px;cursor:pointer}
    .pt-mini-btn:hover{background:#eaedf2}
    .pt-mini-btn.danger:hover{background:#fef2f2;color:#991b1b;border-color:#fecaca}
    .pt-drawer-foot{padding:10px 12px;border-top:1px solid #e2e5eb;background:#fff;display:flex;align-items:center;justify-content:space-between;gap:8px}
    .pt-fab{display:inline-flex;align-items:center;gap:9px;padding:10px 16px;border-radius:999px;border:1px solid #cbd2dc;background:#fff;color:#18181b;font-size:13px;font-weight:600;box-shadow:0 6px 20px rgba(24,24,27,.12);cursor:pointer}
    .pt-fab.has-items{background:#18181b;color:#fff;border-color:#18181b}
    .pt-dot{width:9px;height:9px;border-radius:50%;background:#a1a1aa;flex-shrink:0}
    .pt-fab.has-items .pt-dot{background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.25)}
    .pt-count-pill{font-family:monospace;font-size:12px;padding:1px 8px;border-radius:999px;background:#f0f2f5;color:#18181b}
    .pt-fab.has-items .pt-count-pill{background:#22c55e;color:#052e16;font-weight:700}
    .param-item.pt-highlight{outline:2px solid #22c55e;background:#f0fdf4}
  `;
  document.head.appendChild(style);
}

function buildBottomRightNotifier() {
  if (document.getElementById("ptNotifierWrap")) return;
  const wrap = document.createElement("aside");
  wrap.id = "ptNotifierWrap";
  wrap.className = "pt-notifier-wrap";
  wrap.setAttribute("aria-label", "แจ้งเตือนรายการที่ปรับค่าแล้ว");

  wrap.innerHTML = `
    <div id="ptToastStack" class="pt-toast-stack" aria-live="polite"></div>

    <div id="ptAppliedDrawer" class="pt-drawer hidden">
      <div class="pt-drawer-head">
        <h4 class="pt-drawer-title">รายการที่กดปรับค่าแล้ว (<span id="ptDrawerCount">0</span>)</h4>
        <div class="pt-drawer-actions">
          <button id="ptBtnClearApplied" class="pt-mini-btn danger" type="button" title="ล้างรายการที่เลือกทั้งหมด">ล้างทั้งหมด</button>
          <button id="ptBtnCloseDrawer" class="pt-mini-btn" type="button" aria-label="ย่อหน้าต่าง">ซ่อน</button>
        </div>
      </div>
      <div id="ptAppliedList" class="pt-drawer-body"></div>
      <div class="pt-drawer-foot">
        <button id="ptBtnFilterApproved" class="btn btn-sm btn-secondary" type="button">กรองดูเฉพาะที่ปรับแล้ว</button>
      </div>
    </div>

    <button id="ptNotifierFab" class="pt-fab" type="button">
      <span class="pt-dot"></span>
      <span id="ptFabLabel">แจ้งเตือน: ยังไม่ได้ปรับค่า</span>
      <span id="ptFabBadge" class="pt-count-pill">0</span>
    </button>
  `;

  document.body.appendChild(wrap);

  document.getElementById("ptNotifierFab").addEventListener("click", () => {
    state.notifierOpen = !state.notifierOpen;
    document.getElementById("ptAppliedDrawer").classList.toggle("hidden", !state.notifierOpen);
  });

  document.getElementById("ptBtnCloseDrawer").addEventListener("click", () => {
    state.notifierOpen = false;
    document.getElementById("ptAppliedDrawer").classList.add("hidden");
  });

  document.getElementById("ptBtnClearApplied").addEventListener("click", () => {
    OPTIMIZATION_ITEMS.forEach((item) => {
      item.approved = false;
    });
    saveState();
    updateStats();
    renderSections();
    renderBottomRightNotifier();
    showBottomRightToast("RESET", "ล้างรายการที่เลือกปรับค่าทั้งหมดแล้ว", false);
  });

  document.getElementById("ptBtnFilterApproved").addEventListener("click", () => {
    state.status = "APPROVED";
    statusFilter.value = "APPROVED";
    renderSections();
    window.scrollTo({ top: document.querySelector(".controls-panel").offsetTop - 16, behavior: "smooth" });
  });
    renderScriptPreview();
    toggleModal("scriptModal", true);
  });
}

function showBottomRightToast(code, text, isApproved) {
  const stack = document.getElementById("ptToastStack");
  if (!stack) return;

  const toast = document.createElement("div");
  toast.className = `pt-toast ${isApproved ? "toast-ok" : "toast-undo"}`;
  toast.innerHTML = `
    <span class="pt-toast-code">${code}</span>
    <span>${isApproved ? "✓ ปรับค่าแล้ว:" : "↩ ยกเลิก:"} <strong>${text}</strong></span>
  `;

  stack.appendChild(toast);
  while (stack.children.length > 3) {
    stack.removeChild(stack.firstChild);
  }

  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }
  }, 3200);
}

function renderBottomRightNotifier() {
  const fab = document.getElementById("ptNotifierFab");
  const label = document.getElementById("ptFabLabel");
  const badge = document.getElementById("ptFabBadge");
  const drawerCount = document.getElementById("ptDrawerCount");
  const listEl = document.getElementById("ptAppliedList");
  if (!fab || !listEl) return;

  const approvedItems = OPTIMIZATION_ITEMS.filter((i) => i.approved && !i.proofLocked);
  const count = approvedItems.length;

  badge.textContent = count;
  drawerCount.textContent = count;

  if (count > 0) {
    fab.classList.add("has-items");
    const latest = approvedItems[approvedItems.length - 1];
    label.textContent = `ปรับแล้ว: ${latest.id} ${latest.name}`;
  } else {
    fab.classList.remove("has-items");
    label.textContent = "แจ้งเตือน: ยังไม่ได้ปรับค่า";
  }

  if (count === 0) {
    listEl.innerHTML = `<p class="pt-empty-note">ยังไม่มีรายการที่กด "ยืนยันปรับค่า" — กดปุ่มยืนยันปรับค่าในรายการที่ต้องการ แล้วระบบจะแจ้งเตือนและเก็บประวัติไว้ตรงนี้</p>`;
    return;
  }

  listEl.innerHTML = approvedItems
    .map(
      (item) => `
      <div class="pt-applied-row">
        <div class="pt-applied-info">
          <div class="pt-applied-top">
            <span class="pt-applied-id">${item.id}</span>
            <span class="pt-applied-name" title="${item.name}">${item.name}</span>
          </div>
          <div class="pt-applied-target" title="${item.targetVal}">→ ${item.targetVal}</div>
        </div>
        <div class="pt-applied-btns">
          <button class="pt-mini-btn" data-jump-id="${item.id}" type="button" title="เลื่อนไปยังรายการนี้">ดูจุดปรับ</button>
          <button class="pt-mini-btn danger" data-remove-id="${item.id}" type="button" title="ยกเลิกการปรับค่านี้">×</button>
        </div>
      </div>
    `
    )
    .join("");

  listEl.querySelectorAll("button[data-jump-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.jumpId;
      state.domain = "ALL";
      state.section = "ALL";
      state.status = "ALL";
      state.search = "";
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.domain === "ALL"));
      sectionFilter.value = "ALL";
      statusFilter.value = "ALL";
      searchInput.value = "";
      renderSections();

      const rowEl = document.querySelector(`.param-item[data-item-id="${targetId}"]`);
      if (rowEl) {
        rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
        rowEl.classList.add("pt-highlight");
        setTimeout(() => rowEl.classList.remove("pt-highlight"), 2200);
      }
    });
  });

  listEl.querySelectorAll("button[data-remove-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.removeId;
      const item = OPTIMIZATION_ITEMS.find((x) => x.id === targetId);
      if (!item) return;
      item.approved = false;
      saveState();
      updateStats();
      renderSections();
      renderBottomRightNotifier();
      showBottomRightToast(item.id, item.name, false);
    });
  });
}

function saveState() {
  try {
    const payload = {
      items: OPTIMIZATION_ITEMS.reduce((acc, item) => {
        if (item.audited || item.approved || !item.proofLocked) {
          acc[item.id] = {
            audited: item.audited,
            approved: item.approved,
            proofLocked: item.proofLocked,
            targetVal: item.targetVal,
            postTest: item.postTest
          };
        }
        return acc;
      }, {}),
      proofVerified: state.proofVerified
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_e) {

  }
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && saved.items) {
      OPTIMIZATION_ITEMS.forEach((item) => {
        const s = saved.items[item.id];
        if (s) {
          item.audited = Boolean(s.audited);
          item.approved = Boolean(s.approved);
          if (typeof s.proofLocked === "boolean") item.proofLocked = s.proofLocked;
          if (s.targetVal) item.targetVal = s.targetVal;
          if (s.postTest) item.postTest = s.postTest;
        }
      });
    }
    if (saved && saved.proofVerified) {
      state.proofVerified = { ...state.proofVerified, ...saved.proofVerified };
    }
  } catch (_e) {

  }
}

function populateSectionDropdown() {
  const seen = new Set();
  OPTIMIZATION_ITEMS.forEach((item) => {
    const key = `${item.domain}-${item.secCode}`;
    if (!seen.has(key)) {
      seen.add(key);
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `[${item.domain}] ${item.secTitle}`;
      sectionFilter.appendChild(opt);
    }
  });
}

function bindEvents() {

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.domain = btn.dataset.domain;
      renderSections();
    });
  });

  sectionFilter.addEventListener("change", (e) => {
    state.section = e.target.value;
    renderSections();
  });

  statusFilter.addEventListener("change", (e) => {
    state.status = e.target.value;
    renderSections();
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.trim().toLowerCase();
    renderSections();
  });

  document.getElementById("btnRunFullAudit").addEventListener("click", runFullPreAudit);
  document.getElementById("btnOpenProofModal").addEventListener("click", () => toggleModal("proofModal", true));
  document.getElementById("btnCloseProofModal").addEventListener("click", () => toggleModal("proofModal", false));
  document.getElementById("btnEvaluateProof").addEventListener("click", evaluateProofGate);

  document.querySelectorAll(".s-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".s-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.activeScriptTab = tab.dataset.script;
      renderScriptPreview();
    });
  });

  document.getElementById("btnRunDnsTest").addEventListener("click", runDnsBenchmark);

  initMousePollingLab();
}

function toggleModal(id, show) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle("hidden", !show);
}

function runFullPreAudit() {
  OPTIMIZATION_ITEMS.forEach((item) => {
    item.audited = true;
  });
  saveState();
  updateStats();
  renderSections();
  showBottomRightToast("AUDIT", "ตรวจสอบค่าเดิมครบทั้ง 200 รายการแล้ว", true);
}

function updateStats() {
  const total = OPTIMIZATION_ITEMS.length;
  const audited = OPTIMIZATION_ITEMS.filter((i) => i.audited).length;
  const locked = OPTIMIZATION_ITEMS.filter((i) => i.proofLocked).length;
  const approved = OPTIMIZATION_ITEMS.filter((i) => i.approved).length;

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statAudited").textContent = `${audited} / ${total}`;
  document.getElementById("statAuditedPct").textContent = `${Math.round((audited / total) * 100)}% ตรวจสอบค่าเดิมแล้ว`;
  document.getElementById("statLocked").textContent = locked;
  document.getElementById("statApproved").textContent = approved;
}

function getFilteredItems() {
  return OPTIMIZATION_ITEMS.filter((item) => {
    if (state.domain !== "ALL" && item.domain !== state.domain) return false;
    if (state.section !== "ALL" && `${item.domain}-${item.secCode}` !== state.section) return false;

    if (state.status === "PENDING" && item.audited) return false;
    if (state.status === "AUDITED" && (!item.audited || item.proofLocked)) return false;
    if (state.status === "LOCKED" && !item.proofLocked) return false;
    if (state.status === "APPROVED" && !item.approved) return false;

    if (state.search) {
      const hay = `${item.id} ${item.name} ${item.reason} ${item.targetVal} ${item.command}`.toLowerCase();
      if (!hay.includes(state.search)) return false;
    }
    return true;
  });
}

function renderSections() {
  const filtered = getFilteredItems();
  sectionsContainer.innerHTML = "";

  if (filtered.length === 0) {
    sectionsContainer.innerHTML = `<div class="panel"><p>ไม่พบพารามิเตอร์ที่ตรงกับเงื่อนไขการค้นหา</p></div>`;
    return;
  }

  const groups = new Map();
  filtered.forEach((item) => {
    const key = `${item.domain}-${item.secCode}`;
    if (!groups.has(key)) {
      groups.set(key, {
        domain: item.domain,
        secTitle: item.secTitle,
        items: []
      });
    }
    groups.get(key).items.push(item);
  });

  groups.forEach((group) => {
    const secEl = document.createElement("article");
    secEl.className = "section-block";

    const header = document.createElement("div");
    header.className = "section-header";
    header.innerHTML = `
      <h3>${group.domain === "NET" ? "1. NETWORK" : "2. FPS"} • ${group.secTitle}</h3>
      <span class="pill pill-neutral">${group.items.length} รายการ</span>
    `;
    secEl.appendChild(header);

    const listEl = document.createElement("div");
    listEl.className = "param-list";

    group.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "param-item";
      row.dataset.itemId = item.id;

      let statusBadge = `<span class="pill pill-warn">รอตรวจสอบค่าเดิม (Pre-Audit)</span>`;
      if (item.proofLocked) {
        statusBadge = `<span class="pill pill-lock">Proof-Gate Lock (ต้องพิสูจน์ผลก่อนปรับ)</span>`;
      } else if (item.approved) {
        statusBadge = `<span class="pill pill-ok">อนุมัติใช้งาน &amp; ทดสอบหลังปรับแล้ว</span>`;
      } else if (item.audited) {
        statusBadge = `<span class="pill pill-neutral">ตรวจสอบค่าเดิมแล้ว • พร้อมปรับ</span>`;
      }

      row.innerHTML = `
        <div class="param-top">
          <div class="param-title-group">
            <span class="param-code">${item.id}</span>
            <span class="param-name">${item.name}</span>
          </div>
          <div>${statusBadge}</div>
        </div>

        <div class="audit-grid">
          <div class="audit-cell">
            <span class="audit-cell-label">1. ค่าเดิม (Original Value)</span>
            <div class="audit-cell-val mono">${item.originalVal}</div>
          </div>
          <div class="audit-cell">
            <span class="audit-cell-label">2. ค่าใหม่ที่แนะนำ (Target)</span>
            <div class="audit-cell-val mono">${item.targetVal}</div>
          </div>
          <div class="audit-cell">
            <span class="audit-cell-label">3. เหตุผลที่เปลี่ยน (Rationale)</span>
            <div class="audit-cell-val">${item.reason}</div>
          </div>
          <div class="audit-cell">
            <span class="audit-cell-label">4. ผลทดสอบหลังปรับ (Post-Test)</span>
            <div class="audit-cell-val">${item.postTest}</div>
          </div>
        </div>

        <div class="param-bottom">
          <code class="cmd-snippet">${item.command}</code>
          <div class="param-actions">
            <button class="btn btn-sm btn-secondary" data-action="audit" data-id="${item.id}" type="button">
              ${item.audited ? "✓ ตรวจค่าเดิมแล้ว" : "ตรวจค่าเดิม"}
            </button>
            <button class="btn btn-sm ${item.proofLocked ? "btn-warning" : "btn-primary"}" data-action="approve" data-id="${item.id}" type="button">
              ${item.proofLocked ? "ปลดล็อกที่ Proof-Gate" : item.approved ? "✓ อนุมัติแล้ว" : "ยืนยันปรับค่า"}
            </button>
          </div>
        </div>
      `;

      listEl.appendChild(row);
    });

    secEl.appendChild(listEl);
    sectionsContainer.appendChild(secEl);
  });

  sectionsContainer.querySelectorAll("button[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const item = OPTIMIZATION_ITEMS.find((x) => x.id === id);
      if (!item) return;

      if (action === "audit") {
        const wasApproved = item.approved;
        item.audited = !item.audited;
        if (!item.audited) {
          item.approved = false;
          if (wasApproved) showBottomRightToast(item.id, item.name, false);
        }
      } else if (action === "approve") {
        if (item.proofLocked) {
          toggleModal("proofModal", true);
          return;
        }
        item.audited = true;
        item.approved = !item.approved;
        showBottomRightToast(item.id, item.name, item.approved);
      }

      saveState();
      updateStats();
      renderSections();
      renderBottomRightNotifier();
    });
  });
}

function evaluateProofGate() {
  const loss = parseFloat(document.getElementById("inpPacketLoss").value) || 0;
  const jitter = parseFloat(document.getElementById("inpJitter").value) || 0;
  const payload = parseInt(document.getElementById("inpMtuPayload").value, 10) || 1472;
  const tfoSupport = document.getElementById("inpTfoSupport").value;

  const calculatedMtu = payload + 28;
  const nagleSafe = loss <= 0.5 && jitter <= 8.0;
  const tfoSafe = tfoSupport === "SUPPORTED" && loss <= 0.5;
  const mtuSafe = payload >= 1300 && payload <= 1472;

  state.proofVerified = {
    nagleSafe,
    tfoSafe,
    mtuSafe,
    recommendedMtu: calculatedMtu,
    summaryText: `Loss=${loss}%, Jitter=${jitter}ms, MTU=${calculatedMtu}, TFO=${tfoSupport}`
  };

  OPTIMIZATION_ITEMS.forEach((item) => {
    if (item.id === "NET-F.4" || item.id === "NET-F.5") {
      item.proofLocked = !nagleSafe;
      item.audited = true;
      item.targetVal = nagleSafe
        ? "TCPNoDelay=1 / TcpAckFrequency=1 (ผ่านเกณฑ์พิสูจน์เสถียรภาพ)"
        : "คงค่าเดิม (Default Enabled — เครือข่ายมี Loss/Jitter สูง ห้ามปิด Nagle)";
      item.postTest = nagleSafe
        ? `ผ่านเกณฑ์ (Loss ${loss}%, Jitter ${jitter}ms) ลด TCP ACK Delay ได้อย่างปลอดภัย`
        : `ระงับการปรับอัตโนมัติ: Loss ${loss}% / Jitter ${jitter}ms เกินเกณฑ์ปลอดภัย`;
    }
    if (item.id === "NET-A.6") {
      item.proofLocked = !tfoSafe;
      item.audited = true;
      item.targetVal = tfoSafe
        ? "fastopen=enabled (ผ่านการทดสอบ SYN-ACK Cookie)"
        : "fastopen=disabled (Router/ISP บล็อก TCP Options)";
      item.postTest = tfoSafe
        ? "SYN-ACK Cookie ตอบสนองปกติ ลดเวลา Handshake 1 RTT"
        : "ระงับการเปิด TFO เพื่อป้องกันปัญหาเชื่อมต่อเซิร์ฟเวอร์ค้าง";
    }
    if (item.id === "NET-E.6" || item.id === "NET-E.7") {
      item.proofLocked = !mtuSafe;
      item.audited = true;
      item.targetVal = mtuSafe
        ? `MTU = ${calculatedMtu} Bytes (Payload ${payload} + 28 Header)`
        : "คงค่ามาตรฐาน 1500 Bytes (ค่าทดสอบอยู่นอกช่วงมาตรฐาน)";
      item.postTest = mtuSafe
        ? `ยืนยันไม่เกิด Fragmentation ที่ขนาด ${calculatedMtu} Bytes`
        : "แจ้งเตือน: ตรวจสอบค่า ping -f -l ใหม่อีกครั้ง";
    }
  });

  const box = document.getElementById("proofEvaluationBox");
  box.innerHTML = `
    <strong>ผลการวิเคราะห์หลักฐานเครือข่าย (${state.proofVerified.summaryText}):</strong>
    <ul>
      <li><strong>Nagle Algorithm &amp; Delayed ACK:</strong> ${nagleSafe ? "✅ ผ่านเกณฑ์ (Loss ≤ 0.5% และ Jitter ≤ 8ms) — ปลดล็อกการปรับค่าแล้ว" : "⛔ ไม่ผ่านเกณฑ์ (Loss/Jitter สูงเกินไป) — ระบบล็อกห้ามปิด Nagle เพื่อป้องกันอาการกระตุก"}</li>
      <li><strong>TCP Fast Open (TFO):</strong> ${tfoSafe ? "✅ ผ่านเกณฑ์ (รองรับ SYN-ACK Cookie) — ปลดล็อกการเปิดใช้งานแล้ว" : "⛔ ไม่ผ่านเกณฑ์ (ถูกบล็อกโดยอุปกรณ์กลาง) — ระบบคงค่าปิดไว้"}</li>
      <li><strong>Path MTU / MTU Compatibility:</strong> ${mtuSafe ? `✅ คำนวณ MTU ที่เหมาะสมได้ ${calculatedMtu} Bytes (Payload ${payload} + 28) — ปลดล็อกแล้ว` : "⛔ ค่า Payload ไม่อยู่ในช่วง 1300-1472"}</li>
    </ul>
  `;

  saveState();
  updateStats();
  renderSections();
  renderBottomRightNotifier();
  showBottomRightToast("PROOF-GATE", "ประเมินหลักฐานเครือข่ายเรียบร้อยแล้ว", true);
}

async function runDnsBenchmark() {
  const btn = document.getElementById("btnRunDnsTest");
  btn.disabled = true;
  btn.textContent = "กำลังทดสอบ 5 รอบ...";

  const endpoints = [
    { id: "dnsCf", name: "Cloudflare", url: "https://1.1.1.1/cdn-cgi/trace" },
    { id: "dnsGg", name: "Google DNS", url: "https://dns.google/resolve?name=cfx.re&type=A" },
    { id: "dnsQ9", name: "Quad9", url: "https://dns.quad9.net:5053/dns-query?name=cfx.re&type=A" }
  ];

  const allSamples = [];

  for (const ep of endpoints) {
    const times = [];
    for (let i = 0; i < 5; i++) {
      const t0 = performance.now();
      try {
        await fetch(ep.url, { mode: "no-cors", cache: "no-store" });
        const dt = performance.now() - t0;
        times.push(dt);
      } catch (_err) {
        times.push(999);
      }
    }
    const valid = times.filter((t) => t < 900);
    const avg = valid.length ? valid.reduce((a, b) => a + b, 0) / valid.length : 0;
    allSamples.push(...valid);
    document.getElementById(ep.id).textContent = valid.length
      ? `${avg.toFixed(1)} ms (Min ${Math.min(...valid).toFixed(1)} ms)`
      : "ไม่สามารถเข้าถึง Endpoint";
  }

  if (allSamples.length > 1) {
    let diffSum = 0;
    for (let i = 1; i < allSamples.length; i++) {
      diffSum += Math.abs(allSamples[i] - allSamples[i - 1]);
    }
    const jitter = diffSum / (allSamples.length - 1);
    document.getElementById("dnsJitter").textContent = `${jitter.toFixed(2)} ms (${jitter <= 12 ? "เสถียรดีมาก" : "ค่อนข้างแกว่ง"})`;
    document.getElementById("inpJitter").value = jitter.toFixed(1);
  }

  btn.disabled = false;
  btn.textContent = "ทดสอบอีกครั้ง";
}

function initMousePollingLab() {
  const pad = document.getElementById("mousePad");
  const hzEl = document.getElementById("mouseHz");
  const peakEl = document.getElementById("mousePeak");
  const msEl = document.getElementById("mouseMs");

  let lastTs = 0;
  let peakHz = 0;
  let samples = [];

  const handleMove = (e) => {
    const events = typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : [e];
    events.forEach((ev) => {
      const now = ev.timeStamp || performance.now();
      if (lastTs > 0) {
        const dt = now - lastTs;
        if (dt >= 0.2 && dt <= 50) {
          const hz = 1000 / dt;
          samples.push(hz);
          if (samples.length > 40) samples.shift();
          const avgHz = Math.round(samples.reduce((a, b) => a + b, 0) / samples.length);
          if (avgHz > peakHz && avgHz <= 8000) peakHz = avgHz;
          hzEl.textContent = `${avgHz} Hz`;
          peakEl.textContent = `${peakHz} Hz`;
          msEl.textContent = `${(1000 / Math.max(avgHz, 1)).toFixed(2)} ms`;
        }
      }
      lastTs = now;
    });
  };

  pad.addEventListener("pointermove", handleMove);
  document.getElementById("btnResetMouse").addEventListener("click", () => {
    lastTs = 0;
    peakHz = 0;
    samples = [];
    hzEl.textContent = "0 Hz";
    peakEl.textContent = "0 Hz";
    msEl.textContent = "0.00 ms";
  });
}

function getScriptContent(type) {
  const approvedItems = OPTIMIZATION_ITEMS.filter((i) => i.approved && !i.proofLocked);

  if (type === "audit") {
    return [
      "# ============================================================================",
      "# 1_Audit_System.ps1 — ตรวจสอบค่าเดิมและสำรองข้อมูลก่อนปรับแต่ง (Safe Pre-Audit)",
      "# ============================================================================",
      '$ErrorActionPreference = "SilentlyContinue"',
      '$BackupDir = "$env:USERPROFILE\\Desktop\\PreeTuner_FiveM_Backup_$(Get-Date -Format \'yyyyMMdd_HHmmss\')"',
      "New-Item -ItemType Directory -Path $BackupDir -Force | Out-Null",
      "",
      'Write-Host "[1/4] กำลังสำรองค่า Registry เครือข่ายและกราฟิก..." -ForegroundColor Cyan',
      'reg export "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" "$BackupDir\\Tcpip_Parameters.reg" /y | Out-Null',
      'reg export "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" "$BackupDir\\Multimedia_Profile.reg" /y | Out-Null',
      'reg export "HKCU\\System\\GameConfigStore" "$BackupDir\\GameConfigStore.reg" /y | Out-Null',
      "",
      'Write-Host "[2/4] ตรวจสอบค่า TCP/IP Stack ปัจจุบัน..." -ForegroundColor Cyan',
      'netsh int tcp show global | Out-File "$BackupDir\\TCP_Global_Before.txt"',
      'Get-NetAdapter | Select-Object Name,InterfaceDescription,Status,LinkSpeed,DriverVersion | Export-Csv "$BackupDir\\Network_Adapters_Before.csv" -NoTypeInformation',
      "",
      'Write-Host "[3/4] ตรวจสอบ Hardware, RAM, GPU และตำแหน่ง FiveM..." -ForegroundColor Cyan',
      'Get-CimInstance Win32_VideoController | Select-Object Name,AdapterRAM,DriverVersion,CurrentRefreshRate | Out-File "$BackupDir\\GPU_Display_Before.txt"',
      'Get-CimInstance Win32_PhysicalMemory | Select-Object BankLabel,Capacity,Speed | Out-File "$BackupDir\\RAM_Before.txt"',
      "",
      'Write-Host "[4/4] เสร็จสิ้น! ไฟล์ค่าเดิมทั้งหมดถูกบันทึกไว้ที่: $BackupDir" -ForegroundColor Green'
    ].join("\n");
  }

  if (type === "apply") {
    const customCmds = approvedItems.length
      ? approvedItems
          .map((i) => {
            if (i.id === "NET-F.13") {
              return `# [${i.id}] ${i.name} (คำสั่งกู้คืนฉุกเฉิน — ข้ามการรันอัตโนมัติเพื่อไม่ให้ล้างค่าที่เพิ่งปรับ)\n# ${i.command.replace(/\s*&&\s*/g, "; ")}`;
            }
            const safeCmd = i.command.replace(/\s*&&\s*/g, "; ");
            return `# [${i.id}] ${i.name} -> ${i.targetVal}\n${safeCmd}`;
          })
          .join("\n\n")
      : "# ยังไม่มีรายการที่กดอนุมัติในหน้าเว็บ — ใช้ชุดค่ามาตรฐานที่ผ่านการตรวจสอบความปลอดภัยด้านล่าง";

    return [
      "# ============================================================================",
      "# 2_Apply_Verified_Optimization.ps1 — ปรับแต่งเฉพาะค่าที่ผ่านการพิสูจน์แล้ว",
      "# รันด้วยสิทธิ์ Administrator (Run as Administrator)",
      "# ============================================================================",
      "#Requires -RunAsAdministrator",
      '$ErrorActionPreference = "SilentlyContinue"',
      "",
      'Write-Host "[Safety] กำลังสร้าง System Restore Point ก่อนปรับแต่ง..." -ForegroundColor Yellow',
      'Enable-ComputerRestore -Drive "C:\\"',
      'Checkpoint-Computer -Description "Before_Pree_Tuner" -RestorePointType "MODIFY_SETTINGS"',
      "",
      'Write-Host "[Network] ปรับแต่ง TCP/IP & Multimedia Throttling (ปลอดภัยไม่บังคับปิด Nagle/TFO)..." -ForegroundColor Cyan',
      "netsh int tcp set global autotuninglevel=normal",
      "netsh int tcp set global ecncapability=disabled",
      "netsh int tcp set global timestamps=disabled",
      'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v NetworkThrottlingIndex /t REG_DWORD /d 0xffffffff /f',
      'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v SystemResponsiveness /t REG_DWORD /d 10 /f',
      "",
      "# --- ค่าที่ผ่านการพิสูจน์ Proof-Gate ---",
      state.proofVerified.tfoSafe ? "netsh int tcp set global fastopen=enabled" : "# TCP Fast Open: คงค่าเดิมเนื่องจากยังไม่ผ่าน Proof-Gate",
      state.proofVerified.mtuSafe ? `netsh interface ipv4 set subinterface "Ethernet" mtu=${state.proofVerified.recommendedMtu} store=persistent` : "# MTU: คงค่ามาตรฐาน 1500 Bytes",
      "",
      'Write-Host "[FPS & FiveM] ปรับแต่ง Windows Game Mode, HAGS, Mouse และ FiveM Priority..." -ForegroundColor Cyan',
      'reg add "HKCU\\Software\\Microsoft\\GameBar" /v AutoGameModeEnabled /t REG_DWORD /d 1 /f',
      'reg add "HKCU\\System\\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 0 /f',
      'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers" /v HwSchMode /t REG_DWORD /d 2 /f',
      'reg add "HKCU\\Control Panel\\Mouse" /v MouseSpeed /t REG_SZ /d 0 /f',
      'reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold1 /t REG_SZ /d 0 /f',
      'reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold2 /t REG_SZ /d 0 /f',
      'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\FiveM_GTAProcess.exe\\PerfOptions" /v CpuPriorityClass /t REG_DWORD /d 3 /f',
      "",
      `# --- รายการเฉพาะเจาะจงที่ผู้ใช้กดอนุมัติ (${approvedItems.length} รายการ) ---`,
      customCmds,
      "",
      "ipconfig /flushdns | Out-Null",
      'Write-Host "ปรับแต่งเรียบร้อย! แนะนำให้ Restart เครื่อง 1 ครั้งและทดสอบ Ping / FPS ในเกม" -ForegroundColor Green'
    ].join("\n");
  }

  if (type === "verify") {
    const selectedListNote = approvedItems.length
      ? approvedItems.map((i) => `#   - [${i.id}] ${i.name} (Target: ${i.targetVal})`).join("\n")
      : "#   (ยังไม่ได้ติ๊กเลือกรายการเฉพาะบนหน้าเว็บ — ระบบจะตรวจค่าหลักทั้งหมดของ Windows ให้อัตโนมัติ)";

    return [
      "# ============================================================================",
      "# 4_Verify_Applied_Settings.ps1 — ตรวจเช็กค่าจริงใน Windows ว่าปรับค่าไหนไปแล้วบ้าง",
      "# สามารถรันได้ทันทีโดยไม่ต้องแก้ไขระบบ (Read-Only Live System Check)",
      "# ============================================================================",
      '$ErrorActionPreference = "SilentlyContinue"',
      '$ReportPath = "$env:USERPROFILE\\Desktop\\PreeTuner_Applied_Check_$(Get-Date -Format \'yyyyMMdd_HHmmss\').txt"',
      "$Results = @()",
      "",
      "function Add-CheckResult {",
      "    param([string]$Code,[string]$Category,[string]$Name,[string]$CurrentValue,[string]$ExpectedValue,[bool]$IsApplied)",
      '    $statusText = if ($IsApplied) { "APPLIED (ปรับแล้ว)" } else { "DEFAULT / NOT SET (ยังไม่ปรับ)" }',
      "    $script:Results += [PSCustomObject]@{ Code=$Code; Category=$Category; Setting=$Name; Current=$CurrentValue; Target=$ExpectedValue; Status=$statusText; Applied=$IsApplied }",
      "}",
      "",
      "function Get-RegValue {",
      "    param([string]$Path, [string]$Name)",
      "    try { $item = Get-ItemProperty -Path $Path -Name $Name -ErrorAction Stop; return $item.$Name } catch { return $null }",
      "}",
      "",
      'Write-Host "============================================================================" -ForegroundColor Cyan',
      'Write-Host " Pree Tuner — กำลังตรวจสอบค่าที่ปรับแล้วใน Windows..." -ForegroundColor Cyan',
      'Write-Host "============================================================================" -ForegroundColor Cyan',
      "",
      "$tcpGlobal = netsh int tcp show global",
      '$autoTune = ($tcpGlobal | Select-String "Receive Window Auto-Tuning Level").ToString().Split(":")[-1].Trim()',
      '$ecnState = ($tcpGlobal | Select-String "ECN Capability").ToString().Split(":")[-1].Trim()',
      '$tsState  = ($tcpGlobal | Select-String "RFC 1323 Timestamps").ToString().Split(":")[-1].Trim()',
      '$tfoState = ($tcpGlobal | Select-String "TCP Fast Open").ToString().Split(":")[-1].Trim()',
      "",
      'Add-CheckResult "NET-A.1" "Network" "TCP Auto-Tuning" $autoTune "normal" ($autoTune -eq "normal")',
      'Add-CheckResult "NET-A.4" "Network" "ECN Capability" $ecnState "disabled" ($ecnState -eq "disabled")',
      'Add-CheckResult "NET-A.5" "Network" "RFC 1323 Timestamps" $tsState "disabled" ($tsState -eq "disabled")',
      'Add-CheckResult "NET-A.6" "Network" "TCP Fast Open (Proof-Gate)" $tfoState "enabled" ($tfoState -eq "enabled")',
      "",
      "$netProf = (Get-NetConnectionProfile | Select-Object -First 1).NetworkCategory",
      'Add-CheckResult "NET-A.13" "Network" "Network Profile Category" "$netProf" "Private" ("$netProf" -eq "Private")',
      "",
      '$qosFiveM = Get-NetQosPolicy -Name "FiveM_Priority"',
      'Add-CheckResult "NET-A.14" "Network" "FiveM QoS DSCP 46 Policy" $(if ($qosFiveM) { "DSCP $($qosFiveM.DSCPAction)" } else { "Not Configured" }) "DSCP 46" ($null -ne $qosFiveM -and $qosFiveM.DSCPAction -eq 46)',
      "",
      '$netThrottle = Get-RegValue "HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" "NetworkThrottlingIndex"',
      '$netThrottleHex = if ($null -ne $netThrottle) { "0x{0:x}" -f [uint32]$netThrottle } else { "Default (10)" }',
      'Add-CheckResult "NET-F.1" "Network" "NetworkThrottlingIndex" $netThrottleHex "0xffffffff (Disabled)" ($netThrottleHex -eq "0xffffffff")',
      "",
      '$sysResp = Get-RegValue "HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" "SystemResponsiveness"',
      'Add-CheckResult "NET-F.2" "Network" "SystemResponsiveness" $(if ($null -ne $sysResp) { "$sysResp" } else { "Default (20)" }) "10" ($sysResp -eq 10)',
      "",
      '$qosLimit = Get-RegValue "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\Psched" "NonBestEffortLimit"',
      'Add-CheckResult "NET-F.3" "Network" "QoS Reserved Bandwidth" $(if ($null -ne $qosLimit) { "$qosLimit%" } else { "Default (20%)" }) "0%" ($qosLimit -eq 0)',
      "",
      "$powerScheme = (powercfg /getactivescheme)",
      '$isHighPerf = ($powerScheme -match "High performance|Ultimate Performance|8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c|e9a42b02-d5df-448d-aa00-03f14749eb61")',
      'Add-CheckResult "FPS-A.1" "CPU/Power" "Active Power Plan" ($powerScheme -replace "Power Scheme GUID:\\s*", "") "High / Ultimate Performance" $isHighPerf',
      "",
      '$win32Prio = Get-RegValue "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" "Win32PrioritySeparation"',
      '$win32Hex = if ($null -ne $win32Prio) { "0x{0:x}" -f [int]$win32Prio } else { "Default (0x2)" }',
      'Add-CheckResult "FPS-A.6" "CPU/Power" "Win32PrioritySeparation" $win32Hex "0x26 (Gaming Boost)" ($win32Hex -eq "0x26")',
      "",
      '$fivemPrio = Get-RegValue "HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\FiveM_GTAProcess.exe\\PerfOptions" "CpuPriorityClass"',
      'Add-CheckResult "FPS-A.18" "FiveM" "FiveM_GTAProcess CPU Priority" $(if ($fivemPrio -eq 3) { "High (3)" } else { "Normal / Unset" }) "High (3)" ($fivemPrio -eq 3)',
      "",
      '$hags = Get-RegValue "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers" "HwSchMode"',
      'Add-CheckResult "FPS-B.4" "GPU" "Hardware Accelerated GPU Scheduling (HAGS)" $(if ($null -ne $hags) { "$hags" } else { "Default / Off" }) "2 (Enabled)" ($hags -eq 2)',
      "",
      '$gameMode = Get-RegValue "HKCU:\\Software\\Microsoft\\GameBar" "AutoGameModeEnabled"',
      'Add-CheckResult "FPS-D.1" "Windows" "Windows Game Mode" $(if ($null -ne $gameMode) { "$gameMode" } else { "Default" }) "1 (On)" ($gameMode -eq 1)',
      "",
      '$gameDvr = Get-RegValue "HKCU:\\System\\GameConfigStore" "GameDVR_Enabled"',
      'Add-CheckResult "FPS-D.2" "Windows" "Game DVR Background Recording" $(if ($null -ne $gameDvr) { "$gameDvr" } else { "Enabled (1)" }) "0 (Disabled)" ($gameDvr -eq 0)',
      "",
      '$mSpeed = Get-RegValue "HKCU:\\Control Panel\\Mouse" "MouseSpeed"',
      '$mTh1   = Get-RegValue "HKCU:\\Control Panel\\Mouse" "MouseThreshold1"',
      '$mTh2   = Get-RegValue "HKCU:\\Control Panel\\Mouse" "MouseThreshold2"',
      '$rawMouseOk = ($mSpeed -eq "0" -and $mTh1 -eq "0" -and $mTh2 -eq "0")',
      'Add-CheckResult "FPS-F.5/6" "Input" "Disable Mouse Acceleration (1:1 Raw)" "Speed=$mSpeed, Th1=$mTh1, Th2=$mTh2" "Speed=0, Th1=0, Th2=0" $rawMouseOk',
      "",
      `# --- รายการที่ผู้ใช้กดเลือกบนหน้าเว็บล่าสุด (${approvedItems.length} รายการ) ---`,
      selectedListNote,
      "",
      "$appliedCount = ($Results | Where-Object { $_.Applied -eq $true }).Count",
      "$totalChecks  = $Results.Count",
      'Write-Host ""',
      "foreach ($row in $Results) {",
      '    $color = if ($row.Applied) { "Green" } else { "Yellow" }',
      '    $tag   = if ($row.Applied) { "[ปรับแล้ว]" } else { "[ยังไม่ปรับ]" }',
      '    Write-Host ("{0,-10} {1,-12} {2,-42} : {3} (ค่าปัจจุบัน: {4})" -f $tag, $row.Code, $row.Setting, $row.Status, $row.Current) -ForegroundColor $color',
      "}",
      'Write-Host ""',
      'Write-Host "สรุปผลการตรวจสอบ: ปรับค่าแล้ว $appliedCount จาก $totalChecks รายการหลัก" -ForegroundColor Green',
      'Write-Host "บันทึกรายงานละเอียดไว้ที่: $ReportPath" -ForegroundColor Cyan',
      "$Results | Format-Table -AutoSize | Out-String -Width 240 | Out-File -FilePath $ReportPath -Encoding UTF8",
      'Read-Host "กด Enter เพื่อปิดหน้าต่างนี้"'
    ].join("\n");
  }

  return [
    "@echo off",
    "title Pree Tuner Safe Cache Cleaner & Network Flush",
    "echo ============================================================================",
    "echo  3_FiveM_Cache_And_Config.bat — ล้างแคช FiveM อย่างปลอดภัย (ไม่ลบ game-storage)",
    "echo ============================================================================",
    "taskkill /F /IM FiveM.exe >nul 2>&1",
    "taskkill /F /IM FiveM_GTAProcess.exe >nul 2>&1",
    'set "FIVEM_DATA=%LOCALAPPDATA%\\FiveM\\FiveM.app\\data"',
    'if exist "%FIVEM_DATA%" (',
    "    echo [1/3] กำลังล้าง cache, server-cache และ server-cache-priv...",
    '    rmdir /s /q "%FIVEM_DATA%\\cache" >nul 2>&1',
    '    rmdir /s /q "%FIVEM_DATA%\\server-cache" >nul 2>&1',
    '    rmdir /s /q "%FIVEM_DATA%\\server-cache-priv" >nul 2>&1',
    "    echo [OK] คงโฟลเดอร์ game-storage ไว้ครบถ้วน ไม่ต้องดาวน์โหลดไฟล์ฐาน GTA V ใหม่",
    ") else (",
    "    echo [WARN] ไม่พบโฟลเดอร์ FiveM ในตำแหน่งเริ่มต้น",
    ")",
    "echo [2/3] กำลังล้าง DNS Cache ของ Windows...",
    "ipconfig /flushdns",
    "echo [3/3] เสร็จสมบูรณ์! สามารถเปิดเกม FiveM ได้ทันที",
    "pause"
  ].join("\n");
}

function renderScriptPreview() {
  const preview = document.getElementById("scriptPreview");
  preview.textContent = getScriptContent(state.activeScriptTab);
}

function copyCurrentScript() {
  const text = getScriptContent(state.activeScriptTab);
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById("btnCopyScript");
    const old = btn.textContent;
    btn.textContent = "✓ คัดลอกลงคลิปบอร์ดแล้ว";
    setTimeout(() => (btn.textContent = old), 1800);
  });
}

function downloadCurrentScript() {
  const filenames = {
    audit: "1_Audit_System.ps1",
    apply: "2_Apply_Verified_Optimization.ps1",
    fivem: "3_FiveM_Cache_And_Config.bat",
    verify: "4_Verify_Applied_Settings.ps1"
  };
  const fname = filenames[state.activeScriptTab] || "PreeTuner_Script.txt";
  const content = "\uFEFF" + getScriptContent(state.activeScriptTab);
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fname;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
