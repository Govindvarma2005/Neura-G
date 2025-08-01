import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, Smartphone, Wifi, Satellite } from "lucide-react"

export function LocationTips() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          Tips for Better Location Accuracy
        </CardTitle>
        <CardDescription>Follow these tips to improve your location accuracy</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Satellite className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium">Enable High Accuracy</h4>
              <p className="text-sm text-gray-600">
                Go to your device settings and enable "High accuracy" or "GPS" mode
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-medium">Use Outdoors</h4>
              <p className="text-sm text-gray-600">GPS works best outdoors with clear view of the sky</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Wifi className="w-5 h-5 text-purple-600 mt-0.5" />
            <div>
              <h4 className="font-medium">Enable WiFi & Mobile Data</h4>
              <p className="text-sm text-gray-600">WiFi and cellular networks help improve location accuracy</p>
            </div>
          </div>

          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Indoor locations may be less accurate. Wait a few seconds after enabling location
              sharing for better results.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
