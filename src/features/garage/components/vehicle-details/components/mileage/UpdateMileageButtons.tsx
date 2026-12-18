import { Trans, useLingui } from "@lingui/react/macro";
import { useFormStatus } from "react-dom";

type Props = {
    onCancel: () => void;
};

export default function UpdateMileageButtons({  onCancel }: Props) {

    const {pending} = useFormStatus();
    const { t } = useLingui();

    return (
        <>
            <div className="mt-2 flex justify-end gap-3 border-t border-line pt-4">
                <button
                    type="submit"
                    disabled={pending}
                    className="button-base button-primary cursor-pointer px-5 py-2.5 disabled:cursor-not-allowed"
                >
                    {pending ? t`Saving...` : t`Save`}
                </button>

                <button
                    type="button"
                    disabled={pending}
                    className="button-base button-secondary cursor-pointer px-5 py-2.5 disabled:cursor-not-allowed"
                    onClick={onCancel}
                >
                    <Trans>Cancel</Trans>
                </button>
            </div>
        </>
    )
}
