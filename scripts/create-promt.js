function createPromtSmall() {
  const ringType = localStorage.getItem("selectedRing");
  const metalType = localStorage.getItem("selectedMetal");
  const gemType = localStorage.getItem("selectedGem");

  let sapphireColor = "N/A";

  if (gemType === "Sapphire") {
    sapphireColor =
      localStorage.getItem("selectedSapphireColor") || "Not selected";
  }

  const gemShapeType = localStorage.getItem("selectedGemShape");
  const stoneSettingType = localStorage.getItem("selectedStoneSetting");

  const prompt = `Make an image of my ring with these specifications:

Ring Type: ${ringType}
Metal Type: ${metalType}
Gem Type: ${gemType}
Sapphire Color: ${sapphireColor}
Gem Shape: ${gemShapeType}
Stone Design: ${stoneSettingType}`;

  return prompt;
}
