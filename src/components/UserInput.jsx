import InputGroup from "./InputGroup";

export default function UserInput({ initialUserValues, onChangeInput }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <InputGroup
          label="Initial Investment"
          inputIdentifier="initialInvestment"
          onChangeFunction={onChangeInput}
          value={initialUserValues.initialInvestment}
        />
        <InputGroup
          label="Annual Investment"
          inputIdentifier="annualInvestment"
          onChangeFunction={onChangeInput}
          value={initialUserValues.annualInvestment}
        />
      </div>
      <div className="input-group">
        <InputGroup
          label="Expected Return"
          inputIdentifier="expectedReturn"
          onChangeFunction={onChangeInput}
          value={initialUserValues.expectedReturn}
        />
        <InputGroup
          label="Duration"
          inputIdentifier="duration"
          onChangeFunction={onChangeInput}
          value={initialUserValues.duration}
        />
      </div>
    </section>
  );
}
