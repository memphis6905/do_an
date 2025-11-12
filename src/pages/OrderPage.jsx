import React, { useState } from "react";
// Đảm bảo import đầy đủ các icon cần thiết
import { 
    FaTrash, FaShippingFast, FaGlobe, FaCreditCard, FaSyncAlt, 
    FaMapMarkerAlt, FaCreditCard as CardIcon, FaMoneyBillWave, 
    FaLandmark, FaWallet, FaEllipsisH, FaQrcode 
} from "react-icons/fa"; 
// *Lưu ý: Bạn có thể cần tìm icon Momo, Ngân hàng, v.v., trong các thư viện khác nếu Fa không đủ.
import { useCart } from "../CartContext";

// --- DỮ LIỆU CỐ ĐỊNH ---
const ORDER_ID = "3354654654526"; // Mã đơn hàng


const colorMap = { "Tím": "#9370DB", "Trắng": "#FFFFFF" };
const formatCurrency = (amount) => Math.round(amount).toLocaleString('vi-VN') + 'VNĐ';

const GetColorStyle = (colorName) => {
    const hexCode = colorMap[colorName] || colorName;
    return {
        backgroundColor: hexCode,
        border: hexCode === "#FFFFFF" ? '1px solid #ccc' : '1px solid black',
        width: '12px', height: '12px', borderRadius: '50%', display: 'inline-block',
        marginLeft: '8px', verticalAlign: 'middle',
    };
};

// --- COMPONENT CHÍNH ---
export default function OrderPage() {
    const { cartItems } = useCart();
    const [selectedMethod, setSelectedMethod] = useState('momo'); // 'card' | 'cod' | 'bank' | 'momo' | 'more'
    const [isOtpOpen, setIsOtpOpen] = useState(false);

    const shipping = 30000;
    const subtotal = cartItems.reduce((sum, item) => sum + (Number(item.price) || 0) * item.quantity, 0);
    const shippingFee = cartItems.length > 0 ? shipping : 0;
    const total = subtotal + shippingFee;

    const handlePay = () => {
        const needsOtp = selectedMethod === 'card' || selectedMethod === 'cod';
        if (needsOtp) {
            setIsOtpOpen(true);
            return;
        }
        if (typeof window !== 'undefined' && window.toast) {
            window.toast('Thanh toán thành công!', { type: 'success', duration: 1800 });
        } else {
            alert('Thanh toán thành công!');
        }
    };

    const handleOtpSubmit = () => {
        setIsOtpOpen(false);
        if (typeof window !== 'undefined' && window.toast) window.toast('Thanh toán thành công!', { type: 'success', duration: 1800 });
        else alert('Thanh toán thành công!');
    };
    const handleOtpClose = () => setIsOtpOpen(false);

    return (
        // Thẻ fragment để bao toàn bộ nội dung + footer
        <>
            <div className="order-confirmation-container">
                
                {/* 1. KHỐI THÔNG TIN ĐẦU TRANG */}
                <div className="order-header-info">
                    <h2 className="order-title">Đơn hàng: {ORDER_ID}</h2>
                    <h1 className="order-total-amount">{formatCurrency(total)}</h1>
                    <p className="order-subtotal-note">
                        (Tổng sản phẩm: {formatCurrency(subtotal)} &nbsp;•&nbsp; Phí vận chuyển: {formatCurrency(shippingFee)})
                    </p>
                </div>

                <div className="order-main-content">
                    
                    {/* CỘT TRÁI: DANH SÁCH SẢN PHẨM */}
                    <div className="order-items-list">
                        
                        {/* Hiển thị chi tiết từng sản phẩm (Giống giỏ hàng nhưng không có nút +/-) */}
                        {cartItems.length === 0 ? (
                            <div className="no-results-found">
                                <h3>Chưa có sản phẩm để đặt hàng</h3>
                                <p>Vui lòng thêm sản phẩm vào giỏ trước.</p>
                            </div>
                        ) : (
                            cartItems.map((item) => (
                                <div className="cart-item confirmed-item" key={`${item.id}-${item.size}-${item.color}`}>
                                <div className="item-image-wrapper">
                                    <img src={item.image} alt={item.name} className="item-image" />
                                </div>
                                <div className="item-info">
                                    <h3 className="item-name">{item.name}</h3>
                                        {item.size !== undefined && <p>Size: {item.size}</p>}
                                    <p className="item-color-display">
                                            Màu:
                                            <span style={GetColorStyle(item.color)}></span>
                                    </p>
                                        <p className="item-price">{formatCurrency((Number(item.price) || 0))}</p>
                                </div>
                            </div>
                            ))
                        )}
                    </div>

                    {/* CỘT PHẢI: ĐỊA CHỈ VÀ THANH TOÁN */}
                    <div className="checkout-summary-card">
                        
                        {/* A. Địa chỉ */}
                        <div className="address-section">
                            <h3 className="section-title">Địa chỉ</h3>
                            <p className="address-placeholder">Nhập địa chỉ</p>
                            <div className="delivery-address">
                                <FaMapMarkerAlt />
                                <span className="address-text">47 Phan Chu Trinh Hiệp Phú Thủ Đức</span>
                            </div>
                        </div>

                        {/* B. Phương thức Thanh toán */}
                        <div className="payment-method-section">
                            <div className="payment-icons-row">
                                <PaymentIcon icon={CardIcon} label="Card" isActive={selectedMethod==='card'} onClick={() => setSelectedMethod('card')} />
                                <PaymentIcon icon={FaMoneyBillWave} label="COD" isActive={selectedMethod==='cod'} onClick={() => setSelectedMethod('cod')} />
                                <PaymentIcon icon={FaLandmark} label="Ngân hàng" isActive={selectedMethod==='bank'} onClick={() => setSelectedMethod('bank')} />
                                <div className={`payment-icon-item ${selectedMethod==='momo' ? 'active' : ''}`} onClick={() => setSelectedMethod('momo')}>
                                    <img className="payment-icon-img" src="data:image/png;base64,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" alt="Momo" />
                                    <p>Momo</p>
                                </div>
                                <PaymentIcon icon={FaEllipsisH} label="More" isActive={selectedMethod==='more'} onClick={() => setSelectedMethod('more')} />
                            </div>
                            
                            {/* Nội dung theo tab */}
                            {selectedMethod === 'momo' && (
                            <div className="qr-payment-block">
                                <div>
                                    <img style={{ width: "100px", height: "100px" }}  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAADACAMAAAB/Pny7AAAAaVBMVEUAAAD////4+Pj09PRkZGT7+/txcXHS0tJ/f3/w8PDt7e3X19dRUVEcHBxUVFTc3NxsbGzAwMCYmJhHR0eqqqqjo6PGxsYYGBi0tLTi4uJZWVnMzMyGhoZCQkIvLy8oKCgRERE7OzuPj4+QkFajAAAYRUlEQVR4nO1daaOivA52AUQEZRcQFf3/P/KSBJrQFtSZOXPnnTk5H04t3R4oJc3W1eotctaKcmsBb68KVNH00m23nlICuVGlNZZBC8ERewvgmgNJf6OSv4y+wXyD+RPAxNtZMNFFA1NawTyghX0IyWbLYDj5LjXpLLU3DcwOcp8PrtxiRj5S5XeQ6xVjC0Wt6m4TKNDC9c6v+uSz4J6K/jf9fBbQELabuArMrZ0fZSPApNvNDLmHUAPjQm4g7tUJcpJbNNIZc5O1aoPr1sdOFTj3qc5RpdzTCjJ20Fh575OrHHtaKzDhwZ0b5TaVYESHGp10MEgSDN74RJtbPRgL1aFWSrRbY8YB5yE+25yvEZjT7CA3fzKY8zeYCRh9Sro6GFXArQkMvCLDOwPTPOqsYFzVWB2e1TszgFEvVQ2tTcDo78xpdpAmGDeNPUlx6k7BbHJVIMY17lqVSZn48LvtE8kls4HZQLsxdrG5JElSip7vUNnDD9E2gWt7BhNCu/lmCsY+SBPMJtbmQKOB2fp6AfgIbHCVjvXvAYPZYq7DH6JSa8aYkiU/O/GdITCNVjfe2J+Mp5fTn4wO5ghf6j0+DuIA7GBiRouUaM1ES2D0J6Pfcc/+ZAwwzp8IRmcGfhmYTIDBTsUcEO8M9t8IfkdrZlVqYHa8NH4xmKxSnEuyUWAefgsE17yzAlOnkFmoskR1PqXi2U7J634XGGftKlorMER5f21gNBHM5bpCrnksO5A7oXWgvweCvhzMlKZg1msbmGXa6x1/g/k1YK7zYHZvgdn+/8A0+6An4n8gdWquIz0KyMgRTAXJBD6otzKYUM2b0vWmhha8x9WkLPoNYO5OTzHyUHXTJ4/JbqSDB9eyDoplkAxhYeuOzoSaJ4MpQ8jJdxY6HX8DGCL8NBwwyRvJN7e3+h68078zorHfAeb8M2BiDYzBAXwFmAXe7P8H5k3e7CXX/Hqa6SztSzDI2XSfgHmXay6cWJLztIK5ef012oLUWCzg/p/TFuIjLgDNNDP2ecVIsQIuALikbA6vFgCtC6ewPxk7vfzOLBF9NA9aruCaG/hNH80rCgF5X92tbGDs9BvBWCWaRA6DERJNQf88GHe2XH38CTDIztx/EZhjrTevyJVg2t1hhk5JZgVTw0Vq/YRJV8uF5KlysjBrqtOYu8HcPMvCMLvPg4n662GoszNZcpob5a4VYG5Y20rZ2QZm28J4cK+8jSH5xI2k3yevBfaPBRxgdS4eJFsoUGPS22HuPJhjaVvNzguDvK0+IB0MCQFD3DYj1xwj94gfgaeY5vA86PuF0pkaHzN+Z9znPBhHaAG+SqVhgLELNAhMrMAIgQZJNBHMZgnMb9DP/C1gGv2dwQHahYDIOKw9BWbjaWA8XCFSbkwHE+vT7D02qW/5HXIKBpMlVVUVJJIp+mSOElY/75ODpBaSFRegpACTQWbucGOhBiaDarSMEpjCeWuYq/X7ZMjNiHBO0LcDVXuGWGylgbHT0nfmTfoFYIRKQ8gAvsH8PWC2Pw9mC0Ss2WY7S6TSaafqVaIBDChoh3dGgFGlujjYbDcnVNAOOXC9Yx1VVvcFJFrU4LYkBpofmQSLq1lcwWDdYn6dSLHwIUmSC7JB57RMRsLmAvhd1RqYRzUWKnHR83Ouhot7dukvVcSQgRYpvjOYFjRTtBdK50dWCB6Z6tm3zYJ0gUpkF6isNTAhM7o7GOaD7RsMdsYgXadpp1g8GgHGEGgsgDl/DgZ4wSuDMTiAHwTj2Z/MXwVm8wGYGbndD4Kxz+83wRjTzCmAcCUJbW9ZXHCNElmLtJiS0CURmAaqpcAdbBIoQO8wVksYzKOCS8gQESLBtzy5dSzQQLsdFnCwiwfyUXA9Pwgwgqr5Wy5oo7N+QuBEYPgZbLEsikcD5LcaBkOEZfeYtEsUSUoHNzvCAgfcQ6HMuhRP0Xy48+IAQYH+4A17M6uC1tgCIJFEU1hoGGBI2QN3IkKBwu6hwCTw3SN7r78dzDtYTDDxAhhHA+MsgBHipPfAlJEAE01pVdRKlzSMBX7vtWQQd5NqnReMBfaDsgkLu/Rk+nYdaPcQ9tVoczaAgbo3AeaidFKbl2DavotthU+mQA3YSlfxPMPj8ejw0679PiNrsf+0T4Z4P9yTXg9nJ1RuyEjw2vRlfYDoovy4aqDdCssymLCGjD2DyaAYUhO9AnPryzakhHxgNYNrRtbrwXK7jySa+uTT2Rn7d2a4a8aMfwXGJH08z68CM//R/AbzFhh9mtW/FAy3S2CaD8Cg4LpbBHOZ0u4J6l8vVxkVapD9XZ8sW0jSAnC4WOggtlZh3JdtgymYW7Eby5ZPpXh2T9hRM1VK09bmhvrpAkaGI4krKJt707LODLgi2Af7mrmVR4kLICS7aj+u2sZ3xiBcmvfuFIygLocCKCAjRjOr9xNzAVLFepBLX6pw14+MOm6mZffBc2Ul5ADEWDOc5mTxzh/C12B0PaUOJmImcJBobrUaCwpaqXrEZ5uurLQEhvv/CjB7rcaC6lwHs/kBMF/1ZGiavfdkrGDefTI3fmdWefD+O4NgXLaz0cGsCn4BEcyD34Mtg6F3ptHAzL0z+542BbMOxDVv9wNtD839doviTZ+s/T5599eTAiblwqopvN/utB4jmEcy1tsGbXS7nbmx7a5vnOjusRbgjDkrDUx302gYP7ZW6WCYPlfQ2u3N7N8Z+0dTqDQE2c1NJvR7wbzHAfwzYBaEe18CpmMw8GW+/75pBoqfymeraB1MkPo96cqmitdGF38j5ciK7VqoQdZ1zz7VosYpBe7klqqyFVzyfayM1QL46d01MFefCZVYrT+h1oFb1zWYvWIhth3MILNmMCg8v7PcbB8qITqJdlwWtWNy2JVi66ro+ZaD1DtfQZK+SVB2YGuFTjNQEvIy66DjqXh/g+qHqMBc40ktCDSESkMIAQ2DU5221ml+Zgc6+TG2K2iRcAtwNqyKpAzgx8AI8axhCvwemOjHwESG7coPipr+VjCC9fp5MFIsRX6azJD5zLEJiaYO5m6A6Z6gCdIL1941yx4+gwkvygPJDiYJs4GuKJ0hMCHonXJ+vwhMALklPogaaoQ56KFSaOHxhOQB763/gIwO6j0yRYUCs7phhrxXVsn+yW7VxGSaz3fqdyYsNOBuCy1fpAu1hRDwoj9m+8elZTAGna12nz/qC4BkNzdZArPgDWgQi2dNslvk/kfBGA5G1AdrIciBrtEKBEKYQGD4N00zUmm8N80IDDdGZLedmZlmDiqBdAUSUgq5KX3ak3RMkgKpQoVbzvWe+ViD6lawTmyqdGw8ZeACDDVWgHLpmXKfZG2sLhU+a6IfWKC0g0m3rutuvdXZoK7fNrvu4PvZ/x+SgdP115pgzB18lJy+hdVzO/4W1da7R19DWghMZAB9Y2HQ16iP0K4TqMrVvc/o2aS+BeEFKgpYwMwraDPdm5/mFlsCShL2Zjq9J9CQH00kuZ+QYFSBXwbm+A2G6PwVYO49dQWDOd8xR12/Cp6bOZ1hmtXq2obBtMFmUhZtcjYXBtNBD7dqsxmqDWDYdsapVQsEpnJhCxBG48gIjKu2ACOVQMjDEJi2vJSXRCyhIUt0LxqYiMXDKVsiPlA8LDfIUCzk+3O89F2UkEuyZgKDjZGG6Y4eUyWDQTcpr4JqvOFxE3CZmthJ8Q0kMLi6z5gZLEg04wV3YKMs9sZagCULDcNCgsWzrhmaxADj2saKtCSefenbrIN509xEgtEkmv8OmLWYZlYw3dIA9XgAzBvZp9mawdg3PMN+omMwterCwVtngikVJf6xaY5p0icrr082uBSes0ZRocpW+N5Fx/HK0YdqO/E2ptDiDvmdZ9hIOnrYWwuVPdXxcI0WAPh9hBbKguvFlRqkh8kUio3aZqCVEtfeURC8aUGeHJZ9cnuBlrNSiZVRPDwUxht2rJVIOrmBqJhv4wqK3hu8mZpcelv1C/P9UUEXeV/sflMS6P3g4ALtbhwQcreBqlYeodoFqpUhjLIFAfggncEWjFkkFLQHBCPkdtbgBkRGdBMxM3RC/ciidIZfQLt05rW5yVkHgzEGBAfwS8H8lEDjh8G8+WSse6QFMB2DEVtccqCTT4YFGhfWNl9eg6mCug58Dcw16XPrgMFEKK/ABxEe4BqyHWWYWci5QAEkYkCwrQpFF4gguUISVz4XLh1iuOadYCSQvD4ZzA4yQppmDhR7QqnBdgb7kfcRmYabBuYMuccng2nq0+l0wb1f1PMTDe0DticbVfHI8DTIfgY+8DA+XiNF80Elg7C/FiZYDdmZok8N7l80MerDWBZ7OxTAzhD3ecVObJNjAobIcDkRFef92sgOgUj3bDJoSTpjJ3uktddg7M5AL8FcGIxuPDcDxi7QsJKFA/hXwJw0MG77KRhh40LT7PoKzAfTzALGt5Dnk4UKLhQNZqC5i6OBucf9NaeaGtCUZEd3KqGFviYRBZ4Knt7YmCRcQoK4vzaaxkC7uMYFelmWC7tJrAY8zAAraGnUgA9Jd3odTFjQT1PoZ5BazbXRID28kWBgKcChCFKlu0l11ugibvEmGLbQMMAIb0BBujfgSzAzHACB0TiLsxXMaG7yHwNj6Gdeg9m/mmZ74UGrg2kZjN23WgcjNVeC0bSC6XQ14AQM2r4OHtfKFrbk/cwjP+x2B5qTV9yNHMYCR3+vwNzVliQsGEyGYVx00dMFtyvIatwdqMKhWkpsDH2baVkQYCLcFlW62S6UcnO8tqLgNyhqalUsm6ZCrgKDRmAm9nwGBuOUQkZWIa+xVmCcy8jCHGiOIJjuml2vR92Pfwtsyc6nR9enLyKIDn5hIuwy0cBkwOoctIA7j5bExcgWUTldCCj2M3K+YvO6y8ngDqwbWPFW2IgHgCQ8m2bCG1llAIZ247UzkMEBEBjBtRtgdNM3BmOP1fRTAo2/BYw17swEDPn6GNNMb16AEftPcr6en2YzUbTelM7w72w+7swEjENheJlSDG/na+HtDgpM16ogeCkuDhnUEPF/DTBBpQXPe0LrEBo4L1orYaDhVP300U3KxUHFJLR99rm58WSIjNCX1ju6xKsK3lAHo8/ZldUOQBJtm61mCcKzSZJoXW7FCYy1oR8FY9XPvBmrSSch0PgG8xYYoUH+v4C5K7olo+poUwswG2VvRlqjQlRBEiMs2KPaA60VGrIRmMMjmiixoiEQAnbM42HN1jruK5zZ3kwamZUMRvpwC8eGsuWgv3cFpn5CTF+SzhSQ9HaTzdIuEXYAmfDs7Ivt8ocCs4XCiWE7U6rNGdL+yUF/U+jI7jzenBWYncc1DJWGIIo8pxs16GvcVueaiazRGpeMGpBEFC3DEMcgEgLKnJdgPjE30cHogadegxHBDRYiJUgwUpS6AMYeRu9PBsMhYA1H7Z5TcBUYKCDBqGqzYMCoYgjWNpadgpERbC3TDNHaBfJEpu2MOCkA384GuQwS0uKBA8TTYAHxkCpV6ymWs0ZyRD2huUvkcxfYGJnzx3y6gTgFAUvEHXYE1yip0w0HmRhgdML7IVg/sqsWkbxJBmC3M7J+ZwQ99MaI9O+MvpEySEayXgKz4D8jwdiF1FYOQNBVbwxpKZK2nRbNTf4ZMAtCwF8ExrCnvHwAppRTUudNCEx8HhmVR4LO16pc5OlgKNsKpps2HoV0ZyJlnoMFHrRtZU8l8aWUpjycJDBb8P2uSARCg9ej65GGiyL6kXQGwtR5HI6v1sFUkFtwRCAB5lpOw/idkG3cYkejdKYncmS/qjB5gkHyIFohRdS7QkzAU6PAuNVjLBul2M9SeCNdpSHIPEvjbgNjl2givekOvODaKLQAo07zV4GxPpkvAGM1N/kGswBGV3YNLr7zYFqt3ddg5m1nuiG6CdvOkEn+CVK0w0AwEQSQcTDwlHti2xkSMMP+JqayHh5lclElfNwG4R3cwe8dRu+lJIKhI1MuqjcB5o6X7gwmdfrGfDCYwU1XjJY6yRCkGPZYtB7Ku4DLPd6w+0WBIbNGWoV0owYya8R2cMMnjakrV1Wjm8naZnocaLlIcqtEA4NmjXLbvOHt5QWMIUvmB+M9W1WKof2UuQnRgr2ZXUErZAB2BzrD3ETYziCZEs3/EBg9uMEMGHI5WbCdcWW42g/AYK5wOdHDgptghO2MiCigWzUtgVmB7czebjuD1i+1vnsTYDZQShoQ5mgm4yowDfzcCQuNPVQorGAasMnZDo7ayviGJCcwnEAIUZyaiXKeELBv73VRRLyPACOD5eA1Z61kUdKq6XaGc9bgTSVHbSw/GM/R6xtF5+yiloX+O4OHtil7aQGGXCGxsequnCGPBxik8JNsYSRcYMil4NMvVRrDrYBLhsW5PVrjUkCQl9+Zl/oZCm/00nz+y8B8EqrlPTCvfQH+YDBin/QmmBktxBIYZmekTpXs8m1gtj//ZEg6YwxQgEEBy7NWYO7es/8tmsAzm4qrAuOiFgmlKv6F+3fgIKYhjB7qliD3xjqqArmFK6ugChYLGWCwMTr7CddDlM60uAieUBQkPQIEmGKv1hdmZ1xpwnLuelopMPts1f+Ma1VtcKzYjPL2/qOpanSCuDH8lQXKUdsAQ14a0BHVcmrFw5AvuIw7I8AItZrgAMyHKcGs3og895KM2LPGmUlW/xkkd+aUk/8fGD0q8Adg5o5skWDO/10wFLdOgoHfhkRzBoyQMd6nYGQ8vAV6wBi2chOBjSEY5BqFp0GsWR1YztI4wI5H7A03/c7pUjVg1B9DMtFHJcBwJJgH7TUQzOHYZ1zzvvIux7ATxW7Yu11K8s06jJu5S/W4ad4EkEGN3R/QLl/j3iK0nXFrbEOCsZKIb2bnml+rNJDRPWjszPqTYG0LNGNuYqc3T21cAvNxqJZvMG+BEeFiPwcD+47IGneG5uybYfQWaGI7g47Qu/lYE0HFgXwRzDUvijxldkaC8XL22aajscnvOk0LH3kjoXcCX+scS6VoSLbV/MQpqkOoO44LW90Gekvkk9EVcQZxAT6Ccs7gNOfTJYGHAa7Zdfv9p4WduaPzdQ4594Q7EidTDi4n01wZu7zVj7b8PJT+kvWsVaL5SXQTSVYLDWMLIOk/B0bfnP0RYOw+Zz8JxmKaYtKeYjWBN+BdKJtC4MTJWaEDZ0AaIJm/sHiYwHTsRNih7yHZzpwxuVc9iVdAgOkHMIxhiDyHUeqe+qkMq/CIf8v/KCowBe88MZgzXKYTJ5sErG/owJMGAgvfNTDHEuxsaBEEoxjSaqHtTOKPfYVSbSDAtBmEGK4VmDCBJtJQG6htBljIiAJiGLEKX4RO5croJlYhIJKch3okbXGYTsbb5njGg/Y9WlJpEBirxfvCMUeCpPWsHcwr/cw3GAajW2gsTTPqn6eZp4MR08z+znw0zR7OHMUUO4G2ADuIY4e84jblI2XJZTNX8fHoEi8AmxQ8FX04hqlAGXHIsfT0xhwMuXdxNTDYQssLQIa9YQBjvD1dJlwb0/12hjYHcTZg293vEauKiOjggi4alf3dEy0RhU6TYmiAWeN46MxIZ72xugFbxlhXabBp5bg0g1VB66owerkIo7dw0OHn9mZ2ZyAjXOvK1tiSb/OawQwdQYbpDvwzR1D+M2CEtvnwHhjDUVsfmVXWbAET1FMKrGAaLMaL1+DZFI7x/LPh1EY4Q8CrVbsJgDlnY6ljeNPAgKN2vYux2gF6xyXMO2mDQogR9BaCo3Zd2cG4T+4KR9XaT9SG8wSanQbG2U3vwXBnUHMGzEiDXM+jUqUO+mOuofcwgWsVHnKA6+H9qBHmNtDbqQjHQw4sYD4+UVuAMVxOmIRTt9w222UAyPmVnW1KypHhDTMtNBbAvDyEWoLRnYEEGGEj+VKgIXybX4GxmJssgHl5PPhfAmb10rOJSYhnxdFgMzrN98Do7Ez3o2Bu6BldqMPXqoFFUYe21eqktqGACuTrtezl6Fboww3XE9ra4O+awYCHuN90ajjoFk7aqAy7SEcvcN9PsafPwRiRGgTpAQ5pEHafszWXtRuc6kbaDQeeImr5zrw+hX4BzJLBqW7xPuNAt1YzZcZ69j1tM9KcfuYbzNeBSd4C8xPTDFh10aZQtxKYezeh20VZrK31DYaUaHI2ISjI3ERpcI+DHYBqmD2b5hS0L8E8nrqKGzdKfDPrSiPwjfCRYwtSzfUTtmxVMsQ4V5kYtxyV+P6Tmylx9b9wBul9sMaM6vwlGINwYS11U2CmjW4JKOilFsDupylo0ajhczB261kmeyDdoYuXYOY3JwOYN+NoLvBm/z0wv+rJiGn2tWD+BxaOytJaanVRAAAAAElFTkSuQmCC" alt="" />
                                </div>
                                <p className="qr-instructions">Quý khách quét QR để thực hiện thanh toán</p>
                             </div>
                            )}
                            {selectedMethod === 'card' && (
                                <div style={{display:'block'}}>
                                    <div className="payment-form">
                                        <div className="payment-field full">
                                            <label>Card number</label>
                                            <input placeholder="1234 1234 1234 1234" />
                                        </div>
                                        <div className="payment-field">
                                            <label>Expiration</label>
                                            <input placeholder="MM/YY" />
                                        </div>
                                        <div className="payment-field">
                                            <label>CVC</label>
                                            <input placeholder="CVC" />
                                        </div>
                                        <div className="payment-field full">
                                            <label>Country</label>
                                            <input placeholder="Vietnam" />
                                        </div>
                                    </div>
                                    <div className="saved-cards">
                                        <label><input type="radio" name="savedCard" /> MB 123* **** ****</label>
                                        <label><input type="radio" name="savedCard" /> ACB 345* **** ****</label>
                                    </div>
                                </div>
                            )}
                            {selectedMethod === 'cod' && (
                                <div className="qr-payment-block" style={{display:'block'}}>
                                    <p>Thanh toán tiền mặt khi giao hàng</p>
                                    <p>Nhân viên giao hàng sẽ thu tiền tại địa chỉ giao.</p>
                                </div>
                            )}
                            {selectedMethod === 'bank' && (
                            <div className="qr-payment-block">
                                <div>
                                     <img style={{ width: "100px", height: "100px" }}  src="data:image/png;base64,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" alt="" />
                                </div>
                                <p className="qr-instructions">Quý khách quét QR để thực hiện thanh toán</p>
                                </div>
                            )}
                            {selectedMethod === 'more' && (
                                <div className="qr-payment-block" style={{display:'block'}}>
                                    <p>Ví điện tử khác sẽ được cập nhật thêm.</p>
                            </div>
                            )}
                            
                            <button onClick={handlePay} className="check-button">
                                {(selectedMethod === 'card' || selectedMethod === 'cod') ? 'Done' : 'Check'}
                            </button>
                        </div>
                    </div>

                </div>

                {/* 2. KHỐI DỊCH VỤ & VẬN CHUYỂN (đồng bộ với ProductCart) */}
                <div className="service-info-section">
                    <div className="service-item">
                        <div className="service-icon-wrapper">
                            <FaShippingFast className="service-icon" />
                        </div>
                        <div className="service-text-content">
                            <p className="service-title">VẬN CHUYỂN NHANH</p>
                            <p className="service-detail">Đơn được soạn, đóng gói và vận chuyển sau khi đặt hàng 1-2h</p>
                        </div>
                    </div>

                    <div className="service-item">
                        <div className="service-icon-wrapper">
                            <FaGlobe className="service-icon" />
                        </div>
                        <div className="service-text-content">
                            <p className="service-title">GIAO HÀNG TOÀN QUỐC</p>
                            <p className="service-detail">Có dịch vụ vụ giao hàng trên toàn quốc</p>
                        </div>
                    </div>

                    <div className="service-item">
                        <div className="service-icon-wrapper">
                            <FaCreditCard className="service-icon" />
                        </div>
                        <div className="service-text-content">
                            <p className="service-title">THANH TOÁN LINH HOẠT</p>
                            <p className="service-detail">Tiền mặt/CK/Ví điện tử/thẻ</p>
                        </div>
                    </div>

                    <div className="service-item">
                        <div className="service-icon-wrapper">
                            <FaSyncAlt className="service-icon" />
                        </div>
                        <div className="service-text-content">
                            <p className="service-title">ĐỔI SIZE THOẢI MÁI</p>
                            <p className="service-detail">Đến khi anh em hài lòng</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* OTP MODAL (UI ONLY) */}
            {isOtpOpen && (
                <div className="modal-backdrop" onClick={handleOtpClose}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3 className="modal-title">Xác thực OTP</h3>
                        <p className="modal-subtitle">Vui lòng nhập mã OTP gửi tới số điện thoại của bạn</p>
                        <div className="otp-inputs">
                            <input maxLength="1" inputMode="numeric" />
                            <input maxLength="1" inputMode="numeric" />
                            <input maxLength="1" inputMode="numeric" />
                            <input maxLength="1" inputMode="numeric" />
                            <input maxLength="1" inputMode="numeric" />
                            <input maxLength="1" inputMode="numeric" />
                        </div>
                        <div className="modal-actions">
                            <button className="modal-btn secondary" onClick={handleOtpClose}>Hủy</button>
                            <button className="modal-btn primary" onClick={handleOtpSubmit}>Xác nhận</button>
                        </div>
                        <p className="resend-note">Chưa nhận được mã? <a href="#">Gửi lại</a></p>
                    </div>
                </div>
            )}

            {/* 3. FOOTER MÀU ĐỎ */}
            <div className="red-footer-strip"></div>
        </>
    );
}

// --- CÁC SUB-COMPONENT HỖ TRỢ ---

function PaymentIcon({ icon, label, isActive = false, onClick }) {
    const IconComp = icon;
    return (
        <div className={`payment-icon-item ${isActive ? 'active' : ''}`} onClick={onClick}>
            <IconComp className="payment-icon" />
        <p>{label}</p>
    </div>
);
}

function ServiceItem({ icon, title, detail }) {
    const IconComp = icon;
    return (
    <div className="service-item">
        <div className="service-icon-wrapper">
                <IconComp className="service-icon" />
        </div>
        <div className="service-text-content">
            <p className="service-title">{title}</p>
            <p className="service-detail">{detail}</p>
        </div>
    </div>
);
}