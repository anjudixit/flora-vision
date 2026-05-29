import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { MdOutlineMail } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscriberCount, setSubscriberCount] = useState(25000);

  const handleSubscribe = () => {
    if (!email.trim()) {
      alert("Please enter your email");
      return;
    }

    setSubscriberCount((prev) => prev + 1);
    setSubscribed(true);
    setEmail("");

    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <section className="pt-10 bg-[#F8FBF8]">
      <div className="w-full">
        <div className="relative overflow-hidden bg-linear-to-b from-[#1B4332] via-[#2D6A4F] to-[#40916C] px-8 py-10 md:px-12 md:py-12 text-center shadow-xl">

          {/* Background Blur Effects */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-52 h-52 bg-[#A7D7B8]/20 rounded-full blur-3xl"></div>

          {/* Icon */}
          <div className="relative z-10 flex justify-center">
            <div className="w-44 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white shadow-lg gap-2 opacity-85">
              <MdOutlineMail className="text-xl" />
              <span className="text-sm">
                Free Newsletter
              </span>
            </div>
          </div>

          {/* Heading */}
          <h2 className="relative z-10 text-3xl md:text-5xl font-bold text-white mt-6 font-playfair pb-5">
            Get Plant Care Tips Weekly 🌿
          </h2>

          {/* Subtitle */}
          <p className="relative z-10 text-[#D7EFE2] text-sm md:text-xl mt-4 max-w-2xl mx-auto leading-relaxed italic opacity-80">
            Join{" "}
            <span className="font-semibold">
              {subscriberCount.toLocaleString()}+
              plant lovers
            </span>{" "}
            and receive expert care tips,
            seasonal guides, exclusive offers,
            and plant wellness hacks directly in
            your inbox.
          </p>

          {/* Success Message */}
          {subscribed && (
            <div className="relative z-10 mt-5 flex items-center justify-center gap-2 bg-green-500/20 border border-green-300 text-white px-5 py-3 rounded-xl max-w-md mx-auto animate-pulse">
              <FaCheckCircle className="text-green-300" />
              <span>
                Successfully subscribed! 🌱
                Welcome to FloraVision.
              </span>
            </div>
          )}

          {/* Input */}
          <div className="relative z-10 mt-8 max-w-2xl mx-auto w-full">
            <div className="bg-white rounded-[28px] sm:rounded-full p-2 shadow-lg overflow-hidden">

              <div className="flex flex-col sm:flex-row sm:items-center gap-2">

                {/* Input Wrapper */}
                <div className="flex items-center flex-1 min-w-0 px-3">
                  <MdOutlineMail className="text-gray-400 text-xl shrink-0" />

                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    className="w-full pl-3 pr-2 py-3 outline-none text-[#1B4332] placeholder:text-[#89A698] bg-transparent italic text-[15px] sm:text-[17px]"
                  />
                </div>

                {/* Button */}
                <button
                  onClick={handleSubscribe}
                  className="w-full sm:w-auto bg-[#2F6E52] hover:bg-[#245a43] text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 transition duration-300 font-medium shadow-md whitespace-nowrap"
                >
                  <FiSend />
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom text */}
          <p className="relative z-10 text-[#D7EFE2] text-sm mt-5 italic">
            No spam, ever — unsubscribe anytime 💚
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;