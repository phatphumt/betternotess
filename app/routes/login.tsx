import { Link } from "react-router";

export default function Login() {
  return (
    <main className="flex justify-center items-center flex-col h-screen relative overflow-hidden">
      <p className="absolute bottom-10 text-[400px] font-bold rotate-20 text-white select-none">BetterNotes</p>
      <div className="z-10 flex flex-col justify-center items-center">
        <h1 className="font-semibold text-7xl pb-3">BetterNotes</h1>
        <h2 className="font-medium text-3xl ">เข้าสู่ระบบ</h2>
        <form className="mt-10 flex flex-col gap-10 justify-center items-center">
            <div className="flex flex-col w-xl">
                <p className="font-medium text-2xl">อีเมล</p>
                <input type="email" className="bg-primary p-4 rounded-xl mt-2 drop-shadow-md" placeholder="betternotes@betternotes.com"/>
            </div>
            <div className="flex flex-col w-xl">
                <p className="font-medium text-2xl">รหัสผ่าน</p>
                <input type="password" className="bg-primary p-4 rounded-xl my-2 drop-shadow-md" placeholder="*******************"/>
                <p className="text-disabled">ลืมรหัสผ่าน? • สมัครสมาชิก</p>
            </div>
            <button className="bg-secondary-accent text-white w-[30%] py-3 text-2xl font-md rounded-md drop-shadow-md hover:-translate-y-1 transition-all hover:cursor-pointer">เข้าสู่ระบบ</button>
        </form>
      </div>
    </main>
  );
}
