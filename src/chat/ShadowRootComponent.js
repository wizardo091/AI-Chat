import { useState, useEffect } from "react";
import ReactDOM from "react-dom";
// eslint-disable-next-line import/no-webpack-loader-syntax
import allCss from '!!css-loader?{"sourceMap":false,"exportType":"string"}!./../assets/css/all.css';

const ShadowRootComponent = ({ children }) => {
  const [shadowRoot, setShadowRoot] = useState(null);

  useEffect(() => {
    //Shadow Root
    const shadowDiv = document.createElement("div");
    shadowDiv.id = "autoppia-shadow-root";
    document.body.appendChild(shadowDiv);
    const root = shadowDiv.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = allCss;
    root.appendChild(style);
    setShadowRoot(root);
    return () => {
      document.body.removeChild(shadowDiv);
    };
  }, []);

  return shadowRoot ? ReactDOM.createPortal(children, shadowRoot) : null;
};

export default ShadowRootComponent;
