type SizeBoxProp = {
  size?: number;
};

const SizeBox = ({ size = 5 }: SizeBoxProp) =>  <div style={{ margin: size }} />

export default SizeBox;
