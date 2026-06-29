"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCode = generateCode;
const crypto_1 = __importDefault(require("crypto"));
function generateCode(prefix = "GIFT", sections = 4) {
    // Characters to use (excluding similar-looking characters like 0/O, 1/I)
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    // Calculate how many bytes we need for generating our code
    // We need enough random bytes to select from our character set
    const length = sections * 4;
    const byteLength = Math.ceil((length * Math.log2(characters.length)) / 8);
    // Generate random bytes
    const randomBytes = crypto_1.default.randomBytes(byteLength);
    // Generate the code
    let code = "";
    for (let i = 0; i < length; i++) {
        // Use a modulo operation to select a character from our set
        const randomIndex = randomBytes[i % randomBytes.length] % characters.length;
        code += characters.charAt(randomIndex);
    }
    // Split into chunks of 4 characters
    const chunks = [];
    for (let i = 0; i < code.length; i += 4) {
        chunks.push(code.slice(i, i + 4));
    }
    // Format with prefix
    return prefix ? `${prefix}-${chunks.join("-")}` : chunks.join("-");
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29kZS1nZW5lcmF0b3IuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvdXRpbHMvY29kZS1nZW5lcmF0b3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFFQSxvQ0FrQ0M7QUFwQ0Qsb0RBQTRCO0FBRTVCLFNBQWdCLFlBQVksQ0FDMUIsU0FBaUIsTUFBTSxFQUN2QixXQUFtQixDQUFDO0lBRXBCLHlFQUF5RTtJQUN6RSxNQUFNLFVBQVUsR0FBVyxrQ0FBa0MsQ0FBQztJQUU5RCwyREFBMkQ7SUFDM0QsK0RBQStEO0lBQy9ELE1BQU0sTUFBTSxHQUFXLFFBQVEsR0FBRyxDQUFDLENBQUM7SUFDcEMsTUFBTSxVQUFVLEdBQVcsSUFBSSxDQUFDLElBQUksQ0FDbEMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsTUFBTSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQzVDLENBQUM7SUFFRix3QkFBd0I7SUFDeEIsTUFBTSxXQUFXLEdBQVcsZ0JBQU0sQ0FBQyxXQUFXLENBQUMsVUFBVSxDQUFDLENBQUM7SUFFM0Qsb0JBQW9CO0lBQ3BCLElBQUksSUFBSSxHQUFXLEVBQUUsQ0FBQztJQUN0QixLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUM7UUFDaEMsNERBQTREO1FBQzVELE1BQU0sV0FBVyxHQUNmLFdBQVcsQ0FBQyxDQUFDLEdBQUcsV0FBVyxDQUFDLE1BQU0sQ0FBQyxHQUFHLFVBQVUsQ0FBQyxNQUFNLENBQUM7UUFDMUQsSUFBSSxJQUFJLFVBQVUsQ0FBQyxNQUFNLENBQUMsV0FBVyxDQUFDLENBQUM7SUFDekMsQ0FBQztJQUVELG9DQUFvQztJQUNwQyxNQUFNLE1BQU0sR0FBYSxFQUFFLENBQUM7SUFDNUIsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDO1FBQ3hDLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDcEMsQ0FBQztJQUVELHFCQUFxQjtJQUNyQixPQUFPLE1BQU0sQ0FBQyxDQUFDLENBQUMsR0FBRyxNQUFNLElBQUksTUFBTSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDO0FBQ3JFLENBQUMifQ==