const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Dữ liệu mẫu các chuyến xe (Trong thực tế sẽ lưu ở Database như MySQL/MongoDB)
let trips = [
    {
        id: 1,
        from: "Hà Nội",
        to: "Đà Nẵng",
        time: "19:00",
        price: 350000,
        seats: ["A1", "A2", "A3", "B1", "B2", "B3"],
        bookedSeats: ["A2"] // Ghế A2 đã có người đặt
    },
    {
        id: 2,
        from: "TP. Hồ Chí Minh",
        to: "Đà Nẵng",
        time: "08:00",
        price: 400000,
        seats: ["A1", "A2", "A3", "B1", "B2", "B3"],
        bookedSeats: []
    }
];

// Tuyến đường trả về file giao diện chính
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API tìm kiếm chuyến xe
app.get('/api/search', (req, res) => {
    const { from, to } = req.query;
    const result = trips.filter(t => t.from === from && t.to === to);
    res.json(result);
});

// API đặt vé xe
app.post('/api/book', (req, res) => {
    const { tripId, seat } = req.body;
    const trip = trips.find(t => t.id === parseInt(tripId));

    if (!trip) return res.status(404).json({ success: false, message: "Không tìm thấy chuyến xe" });
    if (trip.bookedSeats.includes(seat)) {
        return res.status(400).json({ success: false, message: "Ghế này đã có người đặt mất rồi!" });
    }

    // Tiến hành đặt ghế
    trip.bookedSeats.push(seat);
    res.json({ success: true, message: `Đặt thành công ghế ${seat}!` });
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});
