import img from "../../assets/pngwing 1.png"

const Banner = () => {
    return (
        <div>
            <div className="hero bg-base-200 min-h-[70vh] rounded-xl my-8 p-20 max-w-6xl mx-auto">
  <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between ">
    <img
      src={img}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
     
      <p className="text-5xl font-bold">
       Books to freshen up <br /> your bookshelf
      </p>
      <button className="btn btn-success text-white font-semibold mt-4">View The List</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;