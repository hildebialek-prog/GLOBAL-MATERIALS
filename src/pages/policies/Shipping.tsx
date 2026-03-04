import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";

const Shipping = () => {
  return (
    <>
      <Helmet>
        <title>Shipping Policy | Global NewMaterials</title>
        <meta name="description" content="Shipping policy for HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED." />
      </Helmet>

      <Layout>
        <section className="py-16 md:py-24">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <h1 className="section-heading mb-8">Shipping Policy</h1>
              
              <div className="prose prose-gray max-w-none space-y-6 text-muted-foreground">
                <p className="text-sm">Last updated: January 2025</p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Processing Time</h2>
                <p>
                  Orders are typically processed within 1-3 business days. You will receive a confirmation 
                  email with tracking information once your order has shipped.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Shipping Methods</h2>
                <p>
                  We offer multiple shipping options including standard and express delivery. 
                  Shipping costs and estimated delivery times are calculated at checkout based on 
                  your location and selected shipping method.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">International Shipping</h2>
                <p>
                  We ship to most countries worldwide. International customers may be responsible for 
                  import duties, taxes, and customs fees imposed by their country. These charges are 
                  not included in the product price or shipping cost.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Delivery Times</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Hong Kong:</strong> 1-3 business days</li>
                  <li><strong>Asia Pacific:</strong> 5-10 business days</li>
                  <li><strong>Europe & Americas:</strong> 7-14 business days</li>
                  <li><strong>Rest of World:</strong> 10-21 business days</li>
                </ul>

                <h2 className="text-xl font-semibold text-foreground mt-8">Order Tracking</h2>
                <p>
                  Once your order ships, you will receive an email with tracking information. 
                  You can track your package using the provided tracking number on the carrier's website.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Shipping Issues</h2>
                <p>
                  If your package is lost, damaged, or significantly delayed, please contact us at 
                  contact@global-newmaterials.com [placeholder] and we will work with you to resolve the issue.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Shipping;
