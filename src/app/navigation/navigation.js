import './navigation.css'
import Link from "next/link";

export default function Navigation() {
  return (
    <div className="head">

      <div><Link href="/"><button className="btn">Home</button></Link></div>
      <div><Link href="/assignment1"><button className="btn">Assignment_1</button></Link></div>
      <div><Link href="/assignment2"><button className="btn">Assignment_2</button></Link></div>
      <div><Link href="/assignment3"><button className="btn">Assignment_3</button></Link></div>
      <div><Link href="/assignment4"><button className="btn">Assignment_4</button></Link></div>

    </div>
  );
}