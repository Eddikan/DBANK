import Debug  "mo:base/Debug";
import Time "mo:base/Time";
import Float "mo:base/Float";

persistent actor DBank{
  stable var balance:Float  = 200;
  balance := 200;
   stable var lastUpdateTime = Time.now(); // Track the last time the balance was compounded
lastUpdateTime := Time.now();
  public func deposit(number: Float) : async Float {
    balance += number;
    return balance;
  };
    public query func get_balance() : async Float {
    return balance;
  };
   public func withdraw(number: Float) : async Float {
    Debug.print("withdrawing");
    if (number > balance) {
      Debug.print("Insufficient funds");
      return 0;
    } else {
      balance -= number;
      return balance;
    };
  };
    public query func getCurrentTime() : async Float {
    let currentTime = Time.now();
    Debug.print("Current time in nanoseconds: " # debug_show(currentTime));
    return Float.fromInt(currentTime);
  };
    public func compoundBalance()  {
    let currentTime = Time.now();
    let elapsedSeconds = (currentTime - lastUpdateTime) / 1000000000; // Convert nanoseconds to seconds
    if (elapsedSeconds > 0) {
      let compoundFactor = 1.01 ** Float.fromInt(elapsedSeconds); // 1% per second
      balance := balance * compoundFactor; // Update balance as Float
      lastUpdateTime := currentTime; // Update the last compounding time
      Debug.print("Balance compounded by 1% per second.");
    } else {
      Debug.print("No time elapsed since last compounding.");
    }
  };
}