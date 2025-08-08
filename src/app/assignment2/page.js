import Link from "next/link";
import '../LayoutCss/layout2.css'

export default function Assignment2() {
  return (
    <div className="container">
      <div className="nav">Nav</div>

      <div className="content">
            <div className="header">Header</div>
            <div className="middle">
                <div className="article">Article</div>
                <div className="aside">Aside</div>
            </div>
            <div className="footer">Footer</div>
      </div>
    </div>
  );
}