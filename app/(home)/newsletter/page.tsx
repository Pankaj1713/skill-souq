import React from 'react'

import Image from 'next/image';
import newsletterImg from "../../../public/nl_img.png"

function MyComponent() {
  <><Image src={newsletterImg} alt="Check Icon" /></>
}

const page = () => {
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">

      <div>
        <Image className="w-full h-auto rounded-[24px]" src={newsletterImg} alt="Newsletter Icon" />
      </div>
      <div>
        <h4 className="text-[24px] font-medium mt-8">Taught by Real Experts</h4>
      </div>
      <p className="text-[16px] text-[#696E6A] mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nisl sapien, tristique vitae enim quis, egestas tempor lectus. Donec nec condimentum magna. Maecenas tempor tempor mi in tincidunt. Vestibulum porta diam vel ornare pulvinar. Donec eget felis venenatis ex vehicula convallis. Pellentesque arcu nisl, luctus non feugiat eu, sollicitudin a urna. Mauris sit amet sem nec lectus volutpat faucibus quis eget dolor. Ut nec iaculis ante. Donec sit amet placerat diam, ullamcorper varius elit. Suspendisse rutrum dui diam, vel cursus erat varius vitae. Pellentesque non lorem molestie tellus ullamcorper auctor eu sit amet velit. Vivamus facilisis non sapien vel sollicitudin. Etiam quis lacinia purus. Mauris libero mauris, finibus sit amet velit sit amet, lacinia rutrum sapien. Proin commodo urna sed commodo dapibus. Vivamus et velit augue.</p>
      <p className="text-[16px] text-[#696E6A] mt-6">Nam sed euismod augue. Sed consectetur, lectus at luctus fringilla, sapien neque sollicitudin ipsum, eget aliquam nunc ex nec sapien. Aenean non justo eu nibh dignissim blandit. Duis quis nisl id ipsum ultrices dictum. Vestibulum convallis condimentum lacus a ornare. Phasellus venenatis suscipit lorem a tempus. Morbi lobortis arcu nisl. Maecenas non purus a metus facilisis semper vitae quis ipsum. Cras lobortis venenatis elit. Proin placerat urna luctus lacus elementum pharetra.</p>
      <p className="text-[16px] text-[#696E6A] mt-6">Proin et vehicula lectus. Nullam vitae mi vitae ex efficitur finibus. Vestibulum imperdiet congue vulputate. Aliquam elit nisi, porttitor et congue sed, blandit sit amet purus. Praesent eget metus luctus, luctus felis ut, mattis sem. Fusce velit sem, mollis eget justo a, elementum aliquam lectus. Curabitur in tellus interdum, faucibus neque eu, finibus odio. Nulla efficitur mauris vel erat imperdiet consectetur. Etiam fermentum est lorem, at feugiat nibh interdum sed. Pellentesque in eleifend erat. Integer sed libero nunc. Cras quis aliquam tellus, sit amet scelerisque metus. Nulla vel ullamcorper quam, sed accumsan enim. Nullam at condimentum turpis.</p>
      <p className="text-[16px] text-[#696E6A] mt-6">Donec sapien ligula, dignissim id velit ac, eleifend scelerisque sem. Integer ullamcorper mi id neque hendrerit iaculis. Donec pharetra, purus et finibus gravida, ante ex sodales urna, a dapibus orci velit sit amet felis. Fusce sit amet odio accumsan, egestas diam vel, blandit lectus. Nullam rutrum tincidunt diam, vitae commodo enim dignissim viverra. Praesent molestie neque viverra sagittis rutrum. Proin posuere laoreet dictum. Quisque quis consequat urna. Duis hendrerit consequat quam a porta. In sed enim pellentesque, venenatis mauris et, porttitor magna. In et dapibus sapien. Vivamus egestas purus id tempor rhoncus.
        Nullam imperdiet risus mollis massa volutpat, in hendrerit orci aliquam. Suspendisse justo leo, suscipit in eros at, ornare imperdiet metus. Integer eu mattis erat. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Sed quam erat, dignissim sit amet nisi quis, auctor tempor neque. Fusce mattis eleifend nunc a fringilla. Suspendisse potenti. Curabitur non ipsum vel arcu tincidunt dictum. Curabitur fringilla elementum ligula, semper auctor est vulputate ac. In eget faucibus tortor.</p>
    </div>
  )
}

export default page