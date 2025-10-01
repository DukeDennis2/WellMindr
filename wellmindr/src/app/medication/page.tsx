import { Header } from '@/components/Header';
import { Button } from '@/components/Button';
import FormInput from '@/components/FormInput'; 

export default function AddMedicationPage() {
  const frequencyOptions = ['Daily', 'Every X hours', 'Weekly', 'Monthly'];

  return (
    <div className="min-h-screen flex flex-col">
      <Header title="Add Medication" backHref="/home" />

      <main className="p-4 flex flex-col flex-grow">
        <form className="flex-grow">
          {/* Medication and Dosage Inputs */}
          <FormInput label="Medication" type="text" placeholder="e.g., Vitamin D" />
          <FormInput label="Dosage" type="text" placeholder="e.g., 1000 IU" />

          {/* Frequency Section */}
          <div className="mb-6">
            <h3 className="text-base font-semibold text-gray-800 mb-3">Frequency</h3>
            <div className="space-y-2">
              {frequencyOptions.map((option) => (
                <div 
                  key={option}
                  // Styling to match the simple list card style
                  className="p-3 border border-gray-200 rounded-lg text-lg text-gray-700 cursor-pointer hover:bg-gray-50"
                >
                  {option}
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Save Button (fixed to the bottom of the screen area) */}
        <div className="p-4">
          <Button type="submit">
            Save
          </Button>
        </div>
      </main>
    </div>
  );
}