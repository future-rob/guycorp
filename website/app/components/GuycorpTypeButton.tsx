import { Button } from "@chakra-ui/react";
import GuycorpTypeLogo from "./icons/GuycorpTypeLogo";

export default function GuycorpTypeButton() {
  return (
    <Button
      h="75px"
      bg="#F9FFA9"
      _hover={{ bg: "#FEF08A" }}
      display="flex"
      alignItems="center"
      justifyContent="center"
      padding="20px 30px"
    >
      <GuycorpTypeLogo width="100%" height="100%" color="black" />
    </Button>
  );
}
