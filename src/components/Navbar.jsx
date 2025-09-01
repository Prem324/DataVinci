const Navbar = () => {
  return (
    <nav className="flex justify-between items-center m-4">
      <p className="p-2 border-4 border-black-500 rounded-lg text-md">
        WHICH MANUKA IS FOR ME?
      </p>
      <ul className="flex gap-20 items-center">
        <li>Shop</li>
        <li>Explore</li>
        <li>
          <img
            className="w-48"
            src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756703345/DataVinci/Link_a6twtd.png"
            alt="logo"
          />
        </li>
        <li>About</li>
        <li>Rewards</li>
        <li>Contact</li>
      </ul>
      <div className="flex gap-5 items-center">
        <img
          src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756703862/DataVinci/Link_1_nfwqv1.png"
          alt="about"
        />
        <img
          src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756703863/DataVinci/SVG_iomdcl.png"
          alt="search"
        />
        <img
          src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756703862/DataVinci/Button_dialog_kqytwv.png"
          alt="cart"
        />
      </div>
    </nav>
  );
};

export default Navbar;
