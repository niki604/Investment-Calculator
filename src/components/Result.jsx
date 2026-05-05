import { calculateInvestmentResults, formatter } from "../util/investment"
const Result = ({ input }) => {

    const resultData = calculateInvestmentResults(input);
    console.log(resultData);
    const initialInvestment = resultData[0].valueEndOfYear - resultData[0].interest - resultData[0].annualInvestment;
    return (

        <table id='result' >
            <thead>
                <tr>
                    <td>Year</td>
                    <td>Investment Value</td>
                    <td>Interest (Year)</td>
                    <td>Total Interest</td>
                    <td>Invested Capital</td>
                </tr>
            </thead>
            <tbody>
                {resultData.map((data) => {
                const totalInterest = data.valueEndOfYear - data.annualInvestment * data.year - initialInvestment;
                const totalAmountInvested = data.valueEndOfYear - totalInterest;
                    return (
                        <tr key={data.year}>
                            <td>{data.year}</td>
                            <td>{formatter.format(data.valueEndOfYear)}</td>
                            <td>{formatter.format(data.interest)}</td>
                            <td>{formatter.format(totalInterest)}</td>
                            <td>{formatter.format(totalAmountInvested)}</td>
                        </tr>
                    )
                })}

            </tbody>
        </table>
    )
}

export default Result