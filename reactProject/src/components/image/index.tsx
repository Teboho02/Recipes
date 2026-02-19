import React from 'react';
import { Image } from 'antd';


type ImageProps = {
    url:string
}

const Images: React.FC<ImageProps> = ({ url }) => {
  console.log(`the url passed ${url}`);

  return (
    <Image
      width={200}
      alt="basic"
      src={url}
    />
  );
};


export default Images;