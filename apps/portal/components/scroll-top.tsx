"use client"
import {ArrowUp} from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollTop() {
  const [visible, setVisible] = useState<boolean>(false);
  const handleScroll=()=>{
    // Show the button when the user scrolls down
    if(window.scrollY>100){
      setVisible(true);
    }else{
      setVisible(false);
    }
  }
  useEffect(() => {

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  //The approach recommended by Next.js
 const isBrowser = () => typeof window !== 'undefined'; 
  const scrollToTop = () => {
     if (!isBrowser()) return;
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", // اسکرول نرم
    });
  };

  return (
      <button type="button" aria-label="بازگشت به بالای صفحه" id="scroll-top" onClick={scrollToTop} className={`${visible?"active":""}`} hidden={!visible}>
        <ArrowUp size={20}/>
      </button>
  );
}
