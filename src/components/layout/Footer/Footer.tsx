export const Footer = () => (
  <footer className="bg-ink text-[#C9D6F5]">
    <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-9 text-sm max-sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-base font-extrabold text-white">tacky0612</span>
        <small className="text-sm">© {new Date().getFullYear()} tacky0612</small>
      </div>
      <p className="text-xs leading-relaxed">
        記載している会社名・製品名・サービス名・ロゴは、各社の商標または登録商標です。本サイトは各社と提携・推奨の関係にはありません。
      </p>
    </div>
  </footer>
);

export default Footer;
