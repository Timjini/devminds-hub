import Map from "@/app/components/common/map";
import PageHeader from "@/app/components/common/page-header";
import InfoCard from "@/entites/academy/ui/info-card";
import Form from "@/entites/contact/form";

const ContactPage = () => {

  return (
    <section className=" min-h-screen pt-32 pb-24 px-2 md:px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto mt-8">
        <PageHeader
          badge="Inquiries & Booking"
          title="Get in Touch"
          description="Send us a message and our performance team will respond within 24 hours."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mt-12">
            <InfoCard />
            <div className="border border-stone-100 relative overflow-hidden">
                <Form />
            </div>
        </div>
      </div>

        <Map url="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2477.581561665406!2d-0.03814422339562706!3d51.61259360312675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761e053a998781%3A0x6a0a0914652f4164!2sLee%20Valley%20Athletics%20Centre!5e0!3m2!1sen!2suk!4v1709123456789!5m2!1sen!2suk" 
           title=""
           width="100%"
           height="100%"
        />
    </section>
  );
};

export default ContactPage;