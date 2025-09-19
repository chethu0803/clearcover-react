import user from "../assets/clear-cover-employee page icon_User 1user.png";

function Blog() {
  return (
    <section className="md:mx-12 mx-2 my-5 flex flex-col space-y-14 bg-gray-100 rounded-xl p-6">
      <div className="flex flex-col justify-center items-center">
        <p className="font-semibold text-4xl">Our Recent Blogs</p>
      </div>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="flex flex-col space-y-10">
          <div className="flex flex-row justify-center lg:justify-evenly items-center bg-white rounded-xl shadow-xl p-4">
            <img src={user} alt="" />
            <div>
              <a href="#" className="text-md lg:text-2xl font-semibold">
                Navigating the Road
              </a>
              <p className="text-sm lg:text-lg text-gray-500">
                A Guide to Auto Insurance Essentials
              </p>
            </div>
          </div>
          <div className="flex flex-row justify-center lg:justify-evenly items-center bg-white rounded-xl shadow-xl p-4">
            <img src={user} alt="" />
            <div>
              <a href="#" className="text-md lg:text-2xl font-semibold">
                Navigating the Road
              </a>
              <p className="text-sm lg:text-lg text-gray-500">
                A Guide to Auto Insurance Essentials
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col space-y-10">
          <div className="flex flex-row justify-center lg:justify-evenly items-center bg-white rounded-xl shadow-xl p-4">
            <img src={user} alt="" />
            <div>
              <a href="#" className="text-md lg:text-2xl font-semibold">
                Navigating the Road
              </a>
              <p className="text-sm lg:text-lg text-gray-500">
                A Guide to Auto Insurance Essentials
              </p>
            </div>
          </div>
          <div className="flex flex-row justify-center lg:justify-evenly items-center bg-white rounded-xl shadow-xl p-4">
            <img src={user} alt="" />
            <div>
              <a href="#" className="text-md lg:text-2xl font-semibold">
                Navigating the Road
              </a>
              <p className="text-sm lg:text-lg text-gray-500">
                A Guide to Auto Insurance Essentials
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center">
        <button disabled className="rounded-full bg-emerald-600 text-gray-50 h-12 w-36 font-semibold">
          Read More
        </button>
      </div>
    </section>
  );
}

export default Blog;
