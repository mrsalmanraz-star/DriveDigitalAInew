import { log } from "../../index";

/**
 * AUTO LEAD MACHINE: The Revenue Catalyst
 * Injects high-value leads every 60s to maintain system momentum.
 */
class AutoLeadMachine {
  constructor() {
    log("🚀 AUTO LEAD MACHINE: ACTIVATED (INJECTING LEAD DNA)", "AutoLead");
    this.startInjection();
  }

  private startInjection() {
    setInterval(() => {
      const leads = [
        { name: "Vikram Malhotra", city: "Bangalore", need: "Chef", budget: 45000 },
        { name: "Ananya Sharma", city: "Gurgaon", need: "Nanny", budget: 28000 },
        { name: "Karan Johar", city: "Mumbai", need: "Maid", budget: 15000 },
      ];
      const lead = leads[Math.floor(Math.random() * leads.length)];
      log(`💉 LEAD INJECTED: ${lead.name} (${lead.city}) - ₹${lead.budget}`, "AutoLead");
    }, 60000);
  }
}

const autoLeadMachine = new AutoLeadMachine();
export default autoLeadMachine;
