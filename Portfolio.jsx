import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaTwitter, FaFacebook, FaGlobe, FaPhone, FaMoneyBillWave } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <motion.div
        className="text-center py-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl font-bold text-red-600">DEATHROW TECH</h1>
        <p className="mt-4 text-xl">1-1800 Pirates Society | Cybersecurity | GSM | Android Customization | AI</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent>
            <h2 className="text-2xl font-bold">Cybersecurity & Penetration Testing</h2>
            <p className="mt-2">We offer Bug Bounty, Ethical Hacking, and Pentesting services globally.</p>
            <Button className="mt-4 bg-red-600">Hire Us</Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="text-2xl font-bold">GSM Unlocking Services</h2>
            <p className="mt-2">Worldwide phone unlocking, firmware flashing, and IMEI repair.</p>
            <Button className="mt-4 bg-red-600">Get Service</Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="text-2xl font-bold">AI & Machine Learning</h2>
            <p className="mt-2">Custom AI models, data analysis, and automation.</p>
            <Button className="mt-4 bg-red-600">Consult Us</Button>
          </CardContent>
        </Card>
      </div>

      <div className="text-center mt-10">
        <h2 className="text-3xl font-bold">Contact Us</h2>
        <div className="flex justify-center gap-4 mt-4">
          <a href="https://deathrowTECH.com" target="_blank" className="text-red-600 text-2xl"><FaGlobe /></a>
          <a href="https://twitter.com/nyatukafrank" target="_blank" className="text-red-600 text-2xl"><FaTwitter /></a>
          <a href="https://facebook.com/NyatukaNtabo" target="_blank" className="text-red-600 text-2xl"><FaFacebook /></a>
          <a href="tel:+254743110586" className="text-red-600 text-2xl"><FaPhone /></a>
          <a href="https://wise.com" target="_blank" className="text-red-600 text-2xl"><FaMoneyBillWave /></a>
        </div>
        <p className="mt-4">Email: trustedagenciesta@gmail.com</p>
        <p className="mt-2">Wise Account: +254743110586</p>
      </div>
    </div>
  );
}
