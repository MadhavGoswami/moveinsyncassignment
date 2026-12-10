import classNames from "classnames";
type CommentBoxProps = {
  value: string;
  onChange: (v: string) => void;
  max: number;
  label: string;
};

export default function CommentBox({
  value,
  onChange,
  max,
  label,
}: CommentBoxProps) {
  const toolong = value.length > max;
  return (
    <div>
      <label htmlFor="comment" className="block text-base font-bold ">
        {label}
      </label>
      <textarea
        id="comment"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className={classNames(
          "block w-full rounded border p-2",
          toolong ? "border-red-500" : "",
        )}
      />
      <p
        className={classNames("text-right text-sm", {
          "text-red-600": toolong,
          "text-gray-500": !toolong,
        })}
      >
        {value.length}/{max}
      </p>
    </div>
  );
}
