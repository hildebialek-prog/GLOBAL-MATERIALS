import { Helmet } from "react-helmet-async";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { FileText, Download, CheckCircle, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const documents = [
  {
    name: "Business Registration Certificate",
    status: "Available",
    placeholder: true,
  },
  { name: "Proof of Address", status: "Available", placeholder: true },
  { name: "Sample Invoice", status: "Available", placeholder: true },
  { name: "Compliance/AML Statement", status: "Available", placeholder: true },
];

const Compliance = () => {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    purpose: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Request Submitted",
      description:
        "We will send the verification pack to your email within 24 hours.",
    });
  };

  return (
    <>
      <Helmet>
        <title>Compliance & Verification | Global NewMaterials</title>
        <meta
          name="description"
          content="Official company verification information for banks, payment providers, and business partners."
        />
      </Helmet>

      <Layout>
        {/* Header */}
        <section className="bg-gradient-hero py-16 md:py-24">
          <div className="container mx-auto text-center">
            <h1 className="section-heading mb-4">Compliance & Verification</h1>
            <p className="section-subheading mx-auto">
              Official company information for verification by banks, payment
              providers, and business partners
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              {/* Company Info */}
              <div className="legal-block mb-12 animate-fade-up">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Verified Company Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Company Name</p>
                    <p className="font-medium text-foreground">
                      HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">
                      Registration Number
                    </p>
                    <p className="font-medium text-foreground">
                      77617165-000-01-25-5
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">
                      Registered Address
                    </p>
                    <p className="font-medium text-foreground">
                      8/F., China Hong Kong Tower, 8–12 Hennessy Road, Wan Chai,
                      Hong Kong
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">
                      Certificate Validity
                    </p>
                    <p className="font-medium text-foreground">17/01/2025</p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="mb-12">
                <h2 className="text-xl font-semibold text-foreground mb-6">
                  Available Documents
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {documents.map((doc, index) => (
                    <div
                      key={doc.name}
                      className="card-float p-4 flex items-center justify-between animate-fade-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">
                            {doc.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            PDF [placeholder]
                          </p>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                        <Download className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Request Form */}
              <div className="card-float p-8">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Request Verification Pack
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Fill out this form to receive our complete verification
                  documentation package.
                </p>

                {submitted ? (
                  <div className="text-center py-8 animate-fade-up">
                    <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <CheckCircle className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Request Submitted Successfully
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      We will send the verification pack to your email within 24
                      hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Organization
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.organization}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              organization: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                          placeholder="Bank Name / Company"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="verification@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Purpose of Verification
                      </label>
                      <textarea
                        required
                        value={formData.purpose}
                        onChange={(e) =>
                          setFormData({ ...formData, purpose: e.target.value })
                        }
                        rows={3}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                        placeholder="KYC verification, payment provider onboarding, etc."
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full gap-2">
                      <Send className="h-4 w-4" />
                      Submit Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Compliance;
