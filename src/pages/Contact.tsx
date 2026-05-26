import { MapPin, Phone, User, Clock, CheckCircle } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen px-4 py-16 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-amber-500/70 text-xs tracking-[0.4em] uppercase mb-2">Get In Touch</p>
          <h2 className="golden-title text-3xl md:text-4xl font-bold tracking-wider">Contact Us</h2>
          <div className="divider-gold w-32 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 border border-amber-100 bg-amber-50/30 rounded-sm shadow-sm space-y-5">
            <h3 className="golden-title text-lg font-bold tracking-wider pb-3 border-b border-amber-100">
              Store Information
            </h3>
            {[
              { icon: <MapPin className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />, label: "Address",
                content: <p className="text-stone-500 text-sm mt-1">Shree Nidhi Sarees<br />Siddhivinayak Complex, Haldion Ka Rasta<br />Johri Bazar, Pink City<br />Jaipur, Rajasthan 302003</p> },
              { icon: <User className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />, label: "Proprietors",
                content: <p className="text-stone-500 text-sm mt-1">Brajesh Khandelwal<br />Sumit Khandelwal<br />Rajesh Khandelwal</p> },
              { icon: <Phone className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />, label: "Phone Numbers",
                content: <div className="space-y-1 mt-1">
                  <a href="tel:+918890749227" className="block text-stone-500 text-sm hover:text-amber-700 transition-colors">+91 88907 49227 (Brajesh)</a>
                  <a href="tel:+919950248824" className="block text-stone-500 text-sm hover:text-amber-700 transition-colors">+91 9950248824 (Sumit)</a>
                  <a href="tel:+919828554894" className="block text-stone-500 text-sm hover:text-amber-700 transition-colors">+91 98285 54894 (Rajesh)</a>
                </div> },
              { icon: <Clock className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />, label: "Store Hours",
                content: <p className="text-stone-500 text-sm mt-1">Monday – Saturday: 10 AM – 8 PM<br />Sunday: 11 AM – 6 PM</p> },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                {item.icon}
                <div>
                  <p className="text-stone-700 font-semibold text-sm">{item.label}</p>
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="p-6 border border-amber-100 bg-white rounded-sm shadow-sm">
              <h3 className="golden-title text-lg font-bold tracking-wider pb-3 mb-5 border-b border-amber-100">
                Visit Our Store
              </h3>
              <div className="p-6 text-center space-y-4 border border-amber-100 bg-amber-50/40 rounded-sm">
                <MapPin className="w-10 h-10 text-amber-400 mx-auto" />
                <p className="golden-title font-bold text-base tracking-wider">SHREE NIDHI SAREES N CREATIONS</p>
                <p className="text-stone-500 text-sm">Siddhivinayak Complex, Haldion Ka Rasta<br />Johri Bazar, Pink City, Jaipur 302003</p>
                <div className="divider-gold" />
                <p className="text-stone-400 text-xs tracking-wider">Located in the heart of Jaipur's textile market</p>
              </div>
            </div>

            <div className="p-6 border border-amber-100 bg-white rounded-sm shadow-sm">
              <h3 className="golden-title text-base font-bold tracking-wider mb-4">Why Choose Us</h3>
              {[
                "Finest quality sarees and lehengas",
                "Authentic Rajasthani craftsmanship",
                "Wide range of designs and fabrics",
                "Competitive pricing",
                "Trusted by thousands of customers",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-stone-100 last:border-0">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <p className="text-stone-500 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
