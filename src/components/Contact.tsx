import { MapPin, Phone, Globe, Mail, MessageCircle, Instagram, Youtube, Facebook, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section className="py-32 bg-surface" id="contact">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="font-label text-secondary tracking-widest uppercase font-bold">Get In Touch</span>
              <h2 className="text-4xl font-headline font-extrabold">Ready to Start Your Journey?</h2>
            </div>

            <div className="grid gap-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary shrink-0">
                  <MapPin size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold font-headline">Visit Our Campus</h4>
                  <p className="text-on-surface/50">Near Benta Chowk, Laheriasara <br />Darbhanga, Bihar</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-xl bg-surface-container-high flex items-center justify-center text-accent-red shrink-0">
                  <Phone size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold font-headline">Contact Support</h4>
                  <a href="tel:+919229025257" className="block text-on-surface/60 hover:text-accent-red transition-colors font-medium">
                    +91 9229025257
                  </a>
                  <a href="mailto:margdarshakss@gmail.com" className="block text-on-surface/60 hover:text-accent-red transition-colors font-medium">
                    margdarshakss@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://wa.me/919229025257"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all shadow-lg"
                title="WhatsApp"
              >
                <MessageCircle size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="mailto:margdarshakss@gmail.com"
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-all shadow-lg"
                title="Email"
              >
                <Mail size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://instagram.com/margdarshakss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-[#E4405F] hover:text-white transition-all shadow-lg"
                title="Instagram"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://youtube.com/@margdarshakss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-[#FF0000] hover:text-white transition-all shadow-lg"
                title="YouTube"
              >
                <Youtube size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://t.me/margdarshakss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-[#0088cc] hover:text-white transition-all shadow-lg"
                title="Telegram"
              >
                <Send size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://www.facebook.com/share/1DaYT2XYAe/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all shadow-lg"
                title="Facebook"
              >
                <Facebook size={20} />
              </motion.a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-surface-container-low rounded-xl overflow-hidden border border-on-surface/10 shadow-inner h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1544.123456789!2d85.8885695!3d26.1114589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed97aa89947847%3A0xc6cb5da37bf7c98e!2sMargdarshak%20Shikshan%20Sansthan!5e0!3m2!1sen!2sin!4v1711475000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Margdarshak Shikshan Sansthan Location"
              className="grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
