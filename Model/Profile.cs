using System.Text.Json.Serialization;

namespace BlazorApp1.Model
{
    public class LiffProfile
    {
        [JsonPropertyName("userId")]
        public string? UserId { get; set; }

        [JsonPropertyName("displayName")]
        public string? DisplayName { get; set; }

        [JsonPropertyName("pictureUrl")]
        public string? PictureUrl { get; set; }

        [JsonPropertyName("statusMessage")]
        public string? StatusMessage { get; set; } // optional
    }
}
