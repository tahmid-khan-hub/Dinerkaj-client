import SleepingCat from "./SleepingCat";
import { useLookUp } from "./useLookUp";
import { useMoreDone } from "./useMoreDone";

// The white cat. It sleeps, and looks up when you finish something
export default function NightCat({ done }: { done: number }) {
    const { looking, lookUp } = useLookUp();

    useMoreDone(done, lookUp);

    return (
        <div className="ml-auto w-fit">
            <SleepingCat looking={looking} />
        </div>
    );
}