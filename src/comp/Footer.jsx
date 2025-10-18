import React from "react";
import "./Footer.css";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t, i18n } = useTranslation();

  if (i18n.language === "ar") {
    return (
      <div className="myfooter">
        <footer dir="rtl" className="ali   ">
          صمم وطور بواسطة ناصر المراد
          <span>
            {" "}
            <i className="fa-solid fa-heart"></i>{" "}
          </span>
        </footer>
      </div>
    );
  }
  return (
    <div className="myfooter">
      <footer className="ali   ">
        {i18n.language === "en" && "Designed and developed by Naser Almurad "}
        {i18n.language === "ar" && "صمم وطور بواسطة ناصر المراد "}
        {i18n.language === "fr" && "Conçu et développé par Naser Almurad"}

        <span>
          {" "}
          <i className="fa-solid fa-heart"></i>{" "}
        </span>
      </footer>
    </div>
  );
};

export default Footer;
