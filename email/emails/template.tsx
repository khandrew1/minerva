import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
  Tailwind,
  Link,
} from "@react-email/components";
import config from "../../tenants/designverse.json";

interface TemplateProps {
  children: React.ReactNode;
  name: string;
  preview: string;
}

const Template = ({ children, name, preview }: TemplateProps) => {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white px-2 font-sans">
          <Container className="mx-auto my-[40px] max-w-[465px] rounded border border-solid border-[#eaeaea] p-[20px]">
            <Section className="mt-[32px]">
              <Img
                src={config.email.logo}
                width="100"
                height="100"
                alt={config.name}
                className="mx-auto my-0"
              />
            </Section>
            <Heading className="mx-0 my-[20px] p-0 text-center text-xl font-normal text-black">
              Thank you for applying!
            </Heading>
            <Text className="leading-[24px] text-black">
              Hello <strong>{name}</strong>,
            </Text>
            {children}
            <Text>
              - {config.name} Team {config.heart}
            </Text>
            <Hr className="mx-0 my-[26px] w-full border border-solid border-[#eaeaea]" />
            <Text>
              Visit{" "}
              <Link href={config.domain} className="text-blue-600">
                {config.domain.replace("https://www.", "")}
              </Link>{" "}
              for more information about {config.name} and follow us on{" "}
              <Link href={config.instagram} className="text-blue-600">
                Instagram
              </Link>{" "}
              and{" "}
              <Link href={config.linkedin} className="text-blue-600">
                LinkedIn
              </Link>{" "}
              for up to date information and announcements.
            </Text>
            <Text className="text-xs leading-[24px] text-[#666666]">
              This invitation was intended for{" "}
              <span className="text-black">{name}</span>. If you were not
              expecting this email, you can ignore this email. If you are
              concerned about your account&apos;s safety, please contact{" "}
              <Link href={`mailto:${config.email}`} className="text-blue-600">
                {config.email_address}
              </Link>{" "}
              to get in touch with us.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default Template;
