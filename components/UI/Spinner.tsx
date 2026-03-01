import Image from "next/image";
import { LoaderCircle } from "lucide-react";

type Props = {
  width?: number;
  height?: number;
}

const Spinner = ({ width, height }: Props) => {

  return (
    <LoaderCircle className="animate-spin spinner" width={width || 24} height={height || 24} />
  );
};

export default Spinner;
