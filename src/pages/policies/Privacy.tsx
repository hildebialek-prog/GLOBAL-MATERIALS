import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";

const Privacy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Global NewMaterials</title>
        <meta name="description" content="Privacy policy for HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED." />
      </Helmet>

      <Layout>
        <section className="py-16 md:py-24">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <h1 className="section-heading mb-8">Privacy Policy</h1>
              
              <div className="prose prose-gray max-w-none space-y-6 text-muted-foreground">
                <p className="text-sm">Last updated: January 2025</p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Introduction</h2>
                <p>
                  HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED ("we," "us," or "our") respects your 
                  privacy and is committed to protecting your personal data. This privacy policy explains 
                  how we collect, use, and safeguard your information.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Information We Collect</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Contact Information:</strong> Name, email address, phone number, shipping address</li>
                  <li><strong>Payment Information:</strong> Credit card details (processed securely by payment providers)</li>
                  <li><strong>Order Information:</strong> Products purchased, order history</li>
                  <li><strong>Technical Data:</strong> IP address, browser type, device information</li>
                </ul>

                <h2 className="text-xl font-semibold text-foreground mt-8">How We Use Your Information</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Process and fulfill your orders</li>
                  <li>Communicate with you about your orders</li>
                  <li>Provide customer support</li>
                  <li>Improve our products and services</li>
                  <li>Comply with legal obligations</li>
                </ul>

                <h2 className="text-xl font-semibold text-foreground mt-8">Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal 
                  data against unauthorized access, alteration, disclosure, or destruction.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Data Sharing</h2>
                <p>
                  We do not sell your personal information. We may share your data with trusted third 
                  parties who assist us in operating our website, processing payments, and delivering 
                  orders, subject to confidentiality agreements.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Your Rights</h2>
                <p>
                  You have the right to access, correct, or delete your personal data. 
                  To exercise these rights, please contact us at contact@global-newmaterials.com [placeholder].
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Cookies</h2>
                <p>
                  We use cookies to enhance your browsing experience and analyze website traffic. 
                  You can control cookie settings through your browser preferences.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Contact Us</h2>
                <p>
                  For privacy-related inquiries, please contact:<br />
                  HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED<br />
                  8/F., China Hong Kong Tower, 8–12 Hennessy Road, Wan Chai, Hong Kong<br />
                  Email: contact@global-newmaterials.com [placeholder]
                </p>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Privacy;
