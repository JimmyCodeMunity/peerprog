import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function JoinRoomForm() {
  const [roomId, setRoomId] = useState(crypto.randomUUID().slice(0, 8));
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(roomId);
    // avigate to room with id
    router.push(`/codebase/${roomId}`);
  };
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="font-poppins">Join Codebase</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                id="email"
                type="text"
                placeholder="codebase id"
                required
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button onClick={handleSubmit} type="submit" className="w-full">
          Join
        </Button>
        <Button variant="outline" className="w-full">
          Create New Base
        </Button>
      </CardFooter>
    </Card>
  );
}
