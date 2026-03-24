import { Text, View } from "react-native";

const fullname = (fname, lname) => {
  return fname + " " + lname;
};

const location = (pueblo, ciudad) => {
  return `${pueblo}, ${ciudad}`;
};

function ShowName() {
  return (
    <View>
      <Text>El nombre es: {fullname("Jonathan", "Cruz Cruz")}</Text>
      <Text>Vivo en: {location("Lajas", "Puerto Rico")}</Text>
    </View>
  );
}

export default ShowName;
