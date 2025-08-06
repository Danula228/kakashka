import React from "react";
import { Menu } from "antd";
import { Link } from "react-router-dom";

const items = [
  {
    key: "expenses",
    label: <Link to="/">Расходы</Link>,
  },
  {
    key: "dashboard",
    label: <Link to="/dashboard">Дашборд</Link>,
  },
  {
    key: "reports",
    label: <Link to="/reports">Отчёты</Link>,
  },
];

function Header() {
  return <Menu mode="horizontal" items={items} />;
}

export default Header;
