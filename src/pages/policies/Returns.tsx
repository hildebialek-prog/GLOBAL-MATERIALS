import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";

const Returns = () => {
  return (
    <>
      <Helmet>
        <title>Returns & Refunds | Global NewMaterials</title>
        <meta name="description" content="Returns and refunds policy for HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED." />
      </Helmet>

      <Layout>
        <section className="py-16 md:py-24">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <h1 className="section-heading mb-8">Returns & Refunds</h1>
              
              <div className="prose prose-gray max-w-none space-y-6 text-muted-foreground">
                <p className="text-sm">Last updated: January 2025</p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Return Policy</h2>
                <p>
                  We accept returns within 30 days of delivery for most items. Products must be unused, 
                  in their original packaging, and in resalable condition.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Non-Returnable Items</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Opened software or digital products</li>
                  <li>Personalized or customized items</li>
                  <li>Items marked as final sale</li>
                  <li>Items damaged through misuse</li>
                </ul>

                <h2 className="text-xl font-semibold text-foreground mt-8">How to Return</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>Contact us at contact@global-newmaterials.com [placeholder] with your order number</li>
                  <li>Receive return authorization and shipping instructions</li>
                  <li>Pack items securely in original packaging</li>
                  <li>Ship to the provided address</li>
                </ol>

                <h2 className="text-xl font-semibold text-foreground mt-8">Refund Process</h2>
                <p>
                  Once we receive and inspect your return, we will process your refund within 5-7 business days. 
                  Refunds will be issued to the original payment method. Please allow additional time for 
                  your bank or credit card company to process the refund.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Damaged or Defective Items</h2>
                <p>
                  If you receive a damaged or defective item, please contact us within 48 hours of delivery 
                  with photos of the damage. We will arrange for a replacement or full refund including 
                  original shipping costs.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">Return Shipping</h2>
                <p>
                  Return shipping costs are the responsibility of the customer unless the return is due to 
                  our error or a defective product. We recommend using a trackable shipping method.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Returns;
