"use client";

interface HWWStepProps {
  title: string;
  description: string;
  index: string;
}

const HWWStep = ({ title, description, index }: HWWStepProps) => {
  return (
    <div
      data-hww-step
      className="z-10 flex max-w-xs flex-col items-center gap-y-3 md:gap-y-4"
    >
      {/* circle */}
      <div className="border-primary text-primary bg-tertiary flex size-12 items-center justify-center rounded-full border text-lg md:size-12">
        <span>{index}</span>
      </div>

      {/* title */}
      <div className="text-foreground text-base md:text-[17px]">{title}</div>

      {/* description */}
      <div className="text-muted text-center text-sm leading-[1.8] max-xl:min-h-[68px] md:text-[15px] md:leading-normal 2xl:min-h-[45px]">
        {description}
      </div>
    </div>
  );
};

export default HWWStep;
