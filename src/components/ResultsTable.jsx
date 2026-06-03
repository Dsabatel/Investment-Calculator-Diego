import { calculateInvestmentResults, formatter } from "../util/investment.js"; 

export default function ResultsTable({ inputValues }) {
  // 1. Ejecutamos la función del profesor pasando nuestro objeto de inputs
  const resultsData = calculateInvestmentResults(inputValues);
  
  // 2. Extraemos el capital inicial para poder calcular los acumulados en el loop
  const initialInvestment = resultsData[0] 
    ? inputValues.initialInvestment 
    : 0;

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {resultsData.map((yearData) => {
          // Operaciones matemáticas requeridas para las últimas dos columnas:
          
          // Capital Invertido = Capital Inicial + (Inversión Anual * Año Actual)
          const totalAmountInvested = 
            initialInvestment + yearData.annualInvestment * yearData.year;
            
          // Interés Total = Valor al Final del Año - Capital Invertido
          const totalInterestEarned = 
            yearData.valueEndOfYear - totalAmountInvested;

          return (
            <tr key={yearData.year}>
              {/* Año */}
              <td>{yearData.year}</td>
              
              {/* Valor al Final del Año (Formateado) */}
              <td>{formatter.format(yearData.valueEndOfYear)}</td>
              
              {/* Interés ganado en el año (Formateado) */}
              <td>{formatter.format(yearData.interest)}</td>
              
              {/* Interés Total Acumulado (Formateado) */}
              <td>{formatter.format(totalInterestEarned)}</td>
              
              {/* Capital Total Invertido hasta el momento (Formateado) */}
              <td>{formatter.format(totalAmountInvested)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

