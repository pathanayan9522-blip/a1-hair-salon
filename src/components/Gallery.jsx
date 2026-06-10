import img from "../assets/img.jpeg";
import video from "../assets/video.mp4";
import video2 from "../assets/video2.mp4";
import { motion } from "framer-motion";
function Gallery() {

    const galleryItems = [
        {
            type: "image",
            src: img,
            title: "Modern Fade Cut",
        },
        {
            type: "video",
            src: video,
            title: "Hair Transformation",
        },
        {
            type: "video",
            src: video2,
            title: "Premium Styling",
        },
    ];

    return (
        <section
            id="gallery"
            className="py-28 bg-gradient-to-b from-black via-[#0d0d0d] to-black"
        >
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">
                    <p className="text-yellow-500 uppercase tracking-[4px]">
                        Our Work
                    </p>

                    <h2 className="text-5xl md:text-6xl font-bold mt-4">
                        Gallery
                    </h2>

                    <div className="w-24 h-1 bg-yellow-500 mx-auto mt-5 rounded-full"></div>

                    <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                        Explore our latest haircuts, beard styling,
                        grooming transformations and customer looks.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {galleryItems.map((item, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-white/5 backdrop-blur-md"
                        >

                            {item.type === "image" ? (
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    className="w-full h-[500px] object-cover transition duration-700 group-hover:scale-110"
                                />
                            ) : (
                                <video
                                    controls
                                    width="100%"
                                    height="500"
                                    muted
                                    autoPlay
                                    loop
                                    playsInline
                                    className="w-full h-[500px] object-cover"
                                >
                                    <source src={item.src} type="video/mp4" />
                                    Your browser does not support video.
                                </video>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>

                            <div className="absolute bottom-0 left-0 right-0 p-6">

                                <h3 className="text-xl font-semibold text-white">
                                    {item.title}
                                </h3>

                                <p className="text-yellow-500 text-sm mt-2">
                                    A1 Hair Salon
                                </p>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Gallery;