import React from "react";
import { FaTrash } from "react-icons/fa";
import { FaShippingFast, FaGlobe, FaCreditCard, FaSyncAlt } from "react-icons/fa";
import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";

export default function ProductCart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const colorMap = {
    "Tím": "#9370DB",
    "Trắng": "#FFFFFF",
    "Vàng": "#FFD700",
  };

  const GetColorStyle = (colorName) => {
    const hexCode = colorMap[colorName] || colorName;
    return {
      backgroundColor: hexCode,
      border: "1px solid black",
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      display: 'inline-block',
      marginLeft: '8px',
      verticalAlign: 'middle',
    };
  };

  const shipping = 30000;
  const subtotal = cartItems.reduce((sum, item) => sum + (Number(item.price) || 0) * item.quantity, 0);
  const shippingFee = cartItems.length > 0 ? shipping : 0;
  const total = subtotal + shippingFee;

  return (
    <div>
      <div className="cart-container">
        <h2 className="cart-title">Giỏ hàng của bạn</h2>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.length === 0 ? (
              <div className="no-results-found">
                <h3>Giỏ hàng trống</h3>
                <p>Hãy thêm sản phẩm từ trang sản phẩm.</p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>
                  <img src={item.image} alt={item.name} className="item-image" />
                  <div className="item-info">
                    <h3 className="item-name">{item.name}</h3>
                    {item.size !== undefined && <h3 className="item-name">Size: {item.size}</h3>}
                    <p className="item-color-display">Màu:
                      <span className="color-swatch" style={GetColorStyle(item.color)}></span>
                    </p>
                    <p className="item-price">{Number(item.price).toLocaleString()}₫</p>
                    <div className="item-quantity">
                      <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id, item.size, item.color)}>
                    <FaTrash />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="cart-summary">
            <h3>Chi tiết đơn hàng</h3>

            <div className="summary-line">
              <span>Tổng giá SP</span>
              <span>{subtotal.toLocaleString()}₫</span>
            </div>

            <div className="summary-line">
              <span>Phí vận chuyển</span>
              <span>{shippingFee.toLocaleString()}₫</span>
            </div>

            <div className="summary-line total">
              <span>Tổng tiền:</span>
              <span>{total.toLocaleString()}₫</span>
            </div>

            <div className="promo-code">
              <input type="text" placeholder="Mã khuyến mãi" />
              <button>Áp dụng</button>
            </div>

            <button
              className="checkout-btn"
              onClick={() => {
                navigate('/orderPage');
              }}
            >
              Thanh toán →
            </button>
          </div>

        </div>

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
      <div className="red-footer-strip">
      </div>
    </div>
  );
}
