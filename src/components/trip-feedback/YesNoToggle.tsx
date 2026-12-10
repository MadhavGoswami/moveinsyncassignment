import classNames from "classnames";

type YesNoToggleProps = {
  question: string;
  value: boolean;
  onChange: (v: boolean) => void;
};

export default function YesNoToggle({
  question,
  value,
  onChange,
}: YesNoToggleProps) {
  return (
    <div>
      <span className="block text-md font-bold ">{question}</span>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={classNames(
            "rounded px-4 py-1",
            value ? "bg-green-600 text-white" : "bg-gray-200 text-black",
          )}
        >
          Yes
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={classNames("rounded px-4 py-1", {
            "bg-red-600 text-white": !value,
            "bg-gray-200": value,
          })}
        >
          NO
        </button>
      </div>
    </div>
  );
}
