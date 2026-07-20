import { useEffect } from "react";

const TawkToScript: React.FC = () => {
    useEffect(() => {
      // Create script element
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://embed.tawk.to/66aba7ff1601a2195b9f84e9/1i478gfvc';
      script.charset = 'UTF-8';
      script.setAttribute('crossorigin', '*');
  
      // Append script to the head or body
      const firstScript = document.getElementsByTagName('script')[0];
      firstScript.parentNode?.insertBefore(script, firstScript);
  
      // Clean up function to remove the script on unmount
      return () => {
        script.remove();
      };
    }, []);
  
    return null;
  };
  
  export default TawkToScript;