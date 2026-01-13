import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // 1. สร้าง State สำหรับเก็บคำค้นหา (searchTerm) และรายการหนังสือ (books)
  const [searchTerm, setSearchTerm] = useState('');
  const [books, setBooks] = useState([]);

  // 2. ใช้ useEffect เพื่อดึงข้อมูลเมื่อ searchTerm มีการเปลี่ยนแปลง
  useEffect(() => {
    
    // [New] สร้างตัวหน่วงเวลา (Debounce) เช่น 1000ms (1 วินาที)
    // เพื่อไม่ให้ยิง API ทุกครั้งที่พิมพ์ทันที
    const delayDebounceFn = setTimeout(() => {

      // --- Start: Logic เดิม (ย้ายเข้ามาอยู่ใน Timeout) ---

      // ถ้าช่องค้นหาว่างเปล่า ให้เคลียร์รายการหนังสือและไม่ต้องยิง API
      if (searchTerm === '') {
        setBooks([]);
        return;
      }

      // ฟังก์ชันสำหรับดึงข้อมูล
      const fetchBooks = async () => {
        try {
          const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${searchTerm}`);
          const data = await response.json();
          
          // ตรวจสอบว่ามีข้อมูล items (หนังสือ) กลับมาหรือไม่
          if (data.items) {
            setBooks(data.items);
          } else {
            setBooks([]); // ถ้าค้นไม่เจอให้เคลียร์ลิสต์
          }
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };

      // เรียกใช้ฟังก์ชัน
      fetchBooks();

      // --- End: Logic เดิม ---

    }, 1000); // กำหนดเวลาหน่วงที่นี่ (1000 milliseconds = 1 second)

    // [New] Cleanup Function: สำคัญมากสำหรับ Debounce
    // ถ้ามีการพิมพ์เพิ่มก่อนครบ 1 วินาที React จะสั่ง clearTimeout ตัวเก่าทิ้ง
    // แล้วเริ่มนับ 1 วินาทีใหม่
    return () => clearTimeout(delayDebounceFn);

  }, [searchTerm]); // Dependency Array: ทำงานเมื่อ searchTerm เปลี่ยน

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      {/* ส่วน Header */}
      <h1>Find a Book</h1>

      {/* ส่วน Input */}
      <input
        type="text"
        placeholder="พิมพ์ชื่อหนังสือ..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '5px', fontSize: '16px', width: '300px' }}
      />

      {/* ส่วนแสดงผลรายการหนังสือ */}
      <ul style={{ marginTop: '20px' }}>
        {books.map((book) => (
          <li key={book.id}>
            {/* แสดงชื่อหนังสือ (Title) */}
            {book.volumeInfo.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;