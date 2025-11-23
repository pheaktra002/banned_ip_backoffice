type SizeBoxProp = {
  size?: number;
};

const SpacingBox = ({ size = 5 }: SizeBoxProp) => <span style={{ margin: size }} />

export default SpacingBox;
