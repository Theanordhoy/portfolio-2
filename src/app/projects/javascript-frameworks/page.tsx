import { ProjectDetail } from "@/app/components/features/ProjectDetail";

export default function JavaScriptFrameworks() {
  return (
    <ProjectDetail
      title="JavaScript Frameworks | E&T"
      image="/javascript-frameworks-homepage.jpg"
      imageAlt="E&T homepage"
      description="E&T is an online shop built as part of the Noroff Frontend Development JavaScript Frameworks course. Users can browse and search for products, add them to a cart and complete a simple checkout."
      features={[
        "Product listing page with a search bar",
        "Product detail page with an add to cart button",
        "Cart page with a list of products, quantity selector, remove buttons and total price calculation",
        "Cart managed with React Context and saved in localStorage",
        "Contact form with validation and error messages",
        "Checkout flow with a confirmation page",
      ]}
      builtWith="The application is built with React, TypeScript, Next.js, Tailwind CSS and the Noroff API. Deployed on Vercel."
      liveUrl="https://javascript-frameworks-seven.vercel.app"
      repoUrl="https://github.com/Theanordhoy/javascript-frameworks/blob/main/README.md"
    />
  );
}
