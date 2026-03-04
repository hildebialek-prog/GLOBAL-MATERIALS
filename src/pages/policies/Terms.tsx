import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";

const Terms = () => {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions | Global NewMaterials</title>
        <meta
          name="description"
          content="Terms and conditions for HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED."
        />
      </Helmet>

      <Layout>
        <section className="py-16 md:py-24">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <h1 className="section-heading mb-8">Terms & Conditions</h1>

              <div className="prose prose-gray max-w-none space-y-6 text-muted-foreground">
                <p className="text-sm">Last updated: January 2025</p>

                <h2 className="text-xl font-semibold text-foreground mt-8">
                  1. Agreement to Terms
                </h2>
                <p>
                  By accessing and using this website operated by HONG KONG
                  GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED ("Company," "we,"
                  "us," or "our"), you agree to be bound by these Terms and
                  Conditions.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">
                  2. Company Information
                </h2>
                <p>
                  <strong>Company Name:</strong> HONG KONG GLOBAL NEW MATERIALS
                  TECHNOLOGY CO LIMITED
                  <br />
                  <strong>Address:</strong> 8/F., China Hong Kong Tower, 8–12
                  Hennessy Road, Wan Chai, Hong Kong
                  <br />
                  <strong>Registration No.:</strong> 77617165-000-01-25-5
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">
                  3. Products and Services
                </h2>
                <p>
                  We offer computer accessories, phone accessories, and home
                  goods. All product descriptions, images, and specifications
                  are provided in good faith and are subject to change without
                  notice.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">
                  4. Pricing and Payment
                </h2>
                <p>
                  All prices are displayed in USD unless otherwise stated. We
                  reserve the right to modify prices at any time. Payment must
                  be received in full before order processing.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">
                  5. Intellectual Property
                </h2>
                <p>
                  All content on this website, including text, graphics, logos,
                  and images, is the property of HONG KONG GLOBAL NEW MATERIALS
                  TECHNOLOGY CO LIMITED and is protected by applicable
                  intellectual property laws.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">
                  6. Limitation of Liability
                </h2>
                <p>
                  To the maximum extent permitted by law, we shall not be liable
                  for any indirect, incidental, special, consequential, or
                  punitive damages arising from your use of our products or
                  services.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">
                  7. Governing Law
                </h2>
                <p>
                  These terms shall be governed by and construed in accordance
                  with the laws of Hong Kong SAR.
                </p>

                <h2 className="text-xl font-semibold text-foreground mt-8">
                  8. Contact
                </h2>
                <p>
                  For questions about these Terms & Conditions, please contact
                  us at contact@global-newmaterials.com [placeholder].
                </p>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Terms;
