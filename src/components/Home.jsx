const Home = () => {
  return (
    <div className="mt-10 pl-4 pr-4">
      <div className="flex">
        <div>
          <img
            className="home-img"
            src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756706979/DataVinci/Container_1_pn7nh2.png"
            alt="product"
          />
        </div>
        <div className="pl-5 flex flex-col gap-6">
          <h1 className="text-4xl">
            Manuka Honey <br /> UMF <span className="text-5xl">24+</span> <br />
            MGO <span className="text-5xl">1122+</span>
          </h1>
          <p className="bg-gray-100 p-2 rounded-lg text-md">
            What is UMF and MGO?
          </p>
          <div className="flex justify-between">
            <p>The Optimiser</p>
            <img
              src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756702772/DataVinci/Link_gebdr7.png"
              alt="reviews"
            />
          </div>
          <p className="w-25">
            For those times in life when quality comes first. This pure UMF™ 24+
            Manuka Honey is powerfully active, sourced from wild and rugged
            locations around Aotearoa New Zealand and great for almost all uses.
            It has a full, delicious flavour and your body will love you for it.
          </p>
          <div className="flex gap-10">
            <img
              src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756702769/DataVinci/certifications_1_ph6t9t.png"
              alt="cert"
            />
            <img
              src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756702770/DataVinci/certifications_j9apik.png"
              alt="cert"
            />
            <img
              src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756702770/DataVinci/certifications_6_lb6ryj.png"
              alt="cert"
            />
            <img
              src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756702770/DataVinci/certifications_5_zjsgx1.png"
              alt="cert"
            />
            <img
              src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756702770/DataVinci/certifications_3_swdwrf.png"
              alt="cert"
            />
            <img
              src="https://res.cloudinary.com/dlakv8a0n/image/upload/v1756702769/DataVinci/certifications_2_adzs5z.png"
              alt="cert"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
