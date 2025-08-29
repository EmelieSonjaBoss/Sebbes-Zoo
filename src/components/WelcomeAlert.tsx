/**
 * Welcome Alert Component
 * 
 * Shows a fun welcome message to first-time visitors
 * with the bucket.png image and zoo app description.
 */

import { useWelcome } from "../contexts/WelcomeContext";
import AlertWindow from "./AlertWindow";

export default function WelcomeAlert() {
  const { showWelcomeAlert, handleWelcomeClose } = useWelcome();

  return (
    <AlertWindow
      isVisible={showWelcomeAlert}
      onClose={handleWelcomeClose}
      icon={
        <div className="flex items-center justify-center">
                                           <img src="/bucket.png" alt="Zoo Bucket" className="w-24 h-24" />
        </div>
      }
      title="Välkommen till Sebbes Zoo!"
      message="Här väntar hungriga magar, lekfulla tassar och små busiga näsor på dig. Mata dina djur, gör rent i deras hem, vårda de som behöver extra omsorg och glöm inte att sprida massor av kärlek. Men akta dig, vissa djur kan vara lite luriga!"
      buttonText="Jag förstår, låt oss börja! "
      autoHide={false}
    />
  );
}
