"use client";

import "./bunnuong.css";
import { useState } from "react";

export default function BunNuong() {
  const [showMore, setShowMore] = useState(false);

  const foods = [
    {
      name: "Bún mắm",
      price: "60.000đ",
      img: "/anh/bunchagio.png",
      sold: "100+ đã bán",
    },
    {
      name: "Bún thịt nướng",
      price: "50.000đ",
      img: "/anh/bunchagio.png",
      sold: "10+ đã bán",
    },
    {
      name: "Bún thịt nướng thập cẩm",
      price: "70.000đ",
      img: "/anh/chechuoinuong.png",
      sold: "2 đã bán",
    },
    {
      name: "Phở bò",
      price: "60.000đ",
      img: "/anh/bunthitnuong.png",
      sold: "50+ đã bán",
    },
    {
      name: "Cơm gà xối mỡ",
      price: "45.000đ",
      img: "/anh/comgaxoimo.png",
      sold: "20+ đã bán",
    },
  ];

  return (
    <div id="wrapper">
      <img className="banner" src="/anh/bunthitnuong.png" />

      {/* HEADER */}
      <div id="header">
        <a href="/">
          <img className="logo" src="/anh/logo.png" />
        </a>

        <div className="header-right">
          <input
            className="search-input"
            placeholder="Tìm món ăn hoặc nhà hàng"
          />

          <button className="login-btn">
            Đăng nhập / Đăng kí
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div id="main">
        <div className="restaurant-info">
          <h1>Bún Thịt Nướng Xuân Mai</h1>
          <p>Sạp 1066/1090 Chợ Bến Thành</p>
          <p>⭐ 4.3 (30 đánh giá)</p>
        </div>

        <button
          className="more-btn"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Thu gọn" : "Nhà hàng tương tự"}
        </button>

        {showMore && (
          <div className="more">
            <div>
              <img src="/anh/chechuoinuong.png" />
              <h4>Chè Chuối Nướng</h4>
            </div>

            <div>
              <img src="/anh/comgaxoimo.png" />
              <h4>Cơm Gà Xối Mỡ</h4>
            </div>
          </div>
        )}

        <div className="menu-cart-layout">
          {/* MENU */}
          <div className="menu-list">
            {foods.map((food, index) => (
              <div className="food-card" key={index}>
                <img src={food.img} />

                <div className="food-info">
                  <h3>{food.name}</h3>
                  <p>{food.sold}</p>
                  <b>{food.price}</b>
                </div>
              </div>
            ))}
          </div>

          {/* CART */}
          <div className="cart-box">
            <h2>Giỏ hàng của tôi</h2>

            <img
              src="https://i.imgur.com/xxl6sAi.png"
              className="cart-icon"
            />

            <p>Giỏ hàng hiện đang trống</p>
          </div>
        </div>
      </div>
    </div>
  );
}